import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

// 1. Setup Environment (equivalent to sites-env.sh)
const runtimeRoot = process.env.SITES_RUNTIME_ROOT || path.join(projectRoot, ".sites-runtime");

const dirsToCreate = [
  path.join(runtimeRoot, "home"),
  path.join(runtimeRoot, "npm-cache"),
  path.join(runtimeRoot, "xdg-config"),
  path.join(runtimeRoot, "tmp"),
  path.join(runtimeRoot, "wrangler", "logs")
];

for (const dir of dirsToCreate) {
  fs.mkdirSync(dir, { recursive: true });
}

process.env.SITES_ENV_READY = "1";
process.env.SITES_PROJECT_ROOT = projectRoot;
process.env.HOME = path.join(runtimeRoot, "home");
process.env.XDG_CONFIG_HOME = path.join(runtimeRoot, "xdg-config");
process.env.TMPDIR = path.join(runtimeRoot, "tmp");
process.env.WRANGLER_WRITE_LOGS = "false";
process.env.WRANGLER_LOG_PATH = path.join(runtimeRoot, "wrangler", "logs");
process.env.MINIFLARE_REGISTRY_PATH = path.join(runtimeRoot, "wrangler", "registry");

delete process.env.NPM_CONFIG_CACHE;
delete process.env.npm_config_cache;
process.env.npm_config_cache = path.join(runtimeRoot, "npm-cache");
process.env.npm_config_audit = "false";
process.env.npm_config_fund = "false";
process.env.npm_config_update_notifier = "false";

delete process.env.npm_config_proxy;
delete process.env.npm_config_http_proxy;
delete process.env.npm_config_https_proxy;
delete process.env.NPM_CONFIG_PROXY;
delete process.env.NPM_CONFIG_HTTP_PROXY;
delete process.env.NPM_CONFIG_HTTPS_PROXY;

// 2. Check vinext availability
const vinextBin = path.join(projectRoot, "node_modules", ".bin", process.platform === "win32" ? "vinext.cmd" : "vinext");
const vinextPkg = path.join(projectRoot, "node_modules", "vinext");

if (!fs.existsSync(vinextBin) && !fs.existsSync(vinextPkg)) {
  console.error("vinext is unavailable. Run npm run install:ci and wait for it to finish before building.");
  process.exit(69);
}

// 3. Bounded vinext build execution
console.log("Running bounded vinext build...");

const parseTimeout = (str, defaultMs) => {
  if (!str) return defaultMs;
  if (str.endsWith("m")) return parseInt(str, 10) * 60 * 1000;
  if (str.endsWith("s")) return parseInt(str, 10) * 1000;
  if (str.endsWith("h")) return parseInt(str, 10) * 60 * 60 * 1000;
  return parseInt(str, 10) || defaultMs;
};

const buildTimeoutMs = parseTimeout(process.env.SITES_BUILD_TIMEOUT, 3 * 60 * 1000);
const killAfterMs = parseTimeout(process.env.SITES_BUILD_KILL_AFTER, 10 * 1000);

const cmd = process.platform === "win32" && fs.existsSync(vinextBin)
  ? vinextBin
  : "npx";
const args = cmd === "npx" ? ["vinext", "build"] : ["build"];

const runBuild = () => {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      cwd: projectRoot,
      env: process.env,
      stdio: "inherit",
      shell: process.platform === "win32"
    });

    let killed = false;
    const timer = setTimeout(() => {
      killed = true;
      console.error(`Build timed out after ${buildTimeoutMs}ms. Sending TERM signal...`);
      child.kill("SIGTERM");
      
      const hardKillTimer = setTimeout(() => {
        console.error(`Build did not terminate. Sending KILL signal...`);
        child.kill("SIGKILL");
      }, killAfterMs);
      hardKillTimer.unref();
    }, buildTimeoutMs);

    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });

    child.on("exit", (code, signal) => {
      clearTimeout(timer);
      if (code === 0) {
        resolve();
      } else if (killed) {
        reject(new Error(`Build process timed out and was killed.`));
      } else {
        reject(new Error(`Build process exited with code ${code}`));
      }
    });
  });
};

// 4. Generate Static HTML index.html for static hosting (KingHost)
async function generateStaticFiles() {
  const workerPath = path.join(projectRoot, "dist", "server", "index.js");
  const clientDir = path.join(projectRoot, "dist", "client");

  if (!fs.existsSync(workerPath)) {
    throw new Error("Cannot generate static HTML: dist/server/index.js does not exist.");
  }

  const workerUrl = pathToFileURL(workerPath);
  workerUrl.searchParams.set("static-export", `${process.pid}-${Date.now()}`);
  const worker = await import(workerUrl.href);

  if (!worker.default || typeof worker.default.fetch !== "function") {
    throw new Error("dist/server/index.js missing default export fetch function");
  }

  const response = await worker.default.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" }
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} }
  );

  if (!response.ok) {
    throw new Error(`Failed to pre-render static HTML. Status: ${response.status}`);
  }

  // Copy fonts from .vinext/fonts if present
  const vinextFontsDir = path.join(projectRoot, ".vinext", "fonts");
  const clientFontsDir = path.join(clientDir, "fonts");
  if (fs.existsSync(vinextFontsDir)) {
    fs.cpSync(vinextFontsDir, clientFontsDir, { recursive: true });
    console.log(`Copied fonts to: dist/client/fonts`);
  }

  let htmlContent = await response.text();
  // Fix local dev/builder vinext font paths to relative static font paths
  htmlContent = htmlContent
    .replace(/(?:\/workspace\/sites\/[^\/\s"']+|\/workspace)?(?:\/\.vinext|\.vinext)?\/fonts\//g, "/fonts/")
    .replace(/\/workspace\/sites\/[^\/\s"']+\/?/g, "/");

  const indexPath = path.join(clientDir, "index.html");
  fs.writeFileSync(indexPath, htmlContent, "utf8");
  console.log(`Generated static HTML page: dist/client/index.html (${(htmlContent.length / 1024).toFixed(1)} KB)`);

  // Generate .htaccess for KingHost / Apache Node.js proxy & static hosting
  const htaccessPath = path.join(clientDir, ".htaccess");
  const htaccessContent = `# KingHost / Apache hosting rules for A&L Engenharia
DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # 1. Se for um arquivo estático existente (JS, CSS, imagens), o Apache entrega direto
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]

  # 2. Todas as demais requisições (PATCH, POST, GET, DELETE na API e SPA) são enviadas ao Node.js
  RewriteRule ^(.*)$ http://127.0.0.1:21055/$1 [P,L]
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json image/svg+xml
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType video/mp4 "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
`;

  fs.writeFileSync(htaccessPath, htaccessContent, "utf8");
  console.log(`Generated Apache .htaccess for KingHost: dist/client/.htaccess`);
}

// Generate ZIP file for simple cPanel / FTP upload
async function createDeployZip() {
  const projectRoot = path.resolve(__dirname, "..");
  const zipPath = path.join(projectRoot, "dist", "site-deploy-www.zip");
  if (fs.existsSync(zipPath)) {
    fs.unlinkSync(zipPath);
  }

  try {
    const clientDir = path.join(projectRoot, "dist", "client");
    const { execSync } = await import("node:child_process");
    if (process.platform === "win32") {
      const psCommand = `powershell -NoProfile -Command "Compress-Archive -Path '${clientDir}\\*' -DestinationPath '${zipPath}' -Force"`;
      execSync(psCommand, { stdio: "ignore" });
    } else {
      execSync(`cd "${clientDir}" && zip -r "${zipPath}" .`, { stdio: "ignore" });
    }
    if (fs.existsSync(zipPath)) {
      const stats = fs.statSync(zipPath);
      console.log(`Generated deploy zip: dist/site-deploy-www.zip (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`);
    }
  } catch (err) {
    console.warn("Notice: Could not automatically generate ZIP archive:", err.message);
  }
}

// 5. Validate artifact
async function validateArtifact() {
  const workerPath = path.join(projectRoot, "dist", "server", "index.js");
  const hostingPath = path.join(projectRoot, "dist", ".openai", "hosting.json");

  if (!fs.existsSync(workerPath)) {
    console.error("Missing Sites Worker entry: dist/server/index.js");
    process.exit(66);
  }
  if (!fs.existsSync(hostingPath)) {
    console.error("Missing packaged Sites manifest: dist/.openai/hosting.json");
    process.exit(66);
  }

  const hostingContent = fs.readFileSync(hostingPath, "utf8");
  JSON.parse(hostingContent);

  const workerUrl = pathToFileURL(workerPath);
  workerUrl.searchParams.set("sites-validation", `${process.pid}-${Date.now()}`);
  const worker = await import(workerUrl.href);

  if (!worker.default || typeof worker.default.fetch !== "function") {
    throw new Error("dist/server/index.js must have an ESM default export with fetch(request, env, ctx)");
  }

  console.log("Validated Sites artifact: ESM Worker default.fetch and hosting manifest are present.");
}

async function main() {
  try {
    await runBuild();
    await generateStaticFiles();
    await createDeployZip();
    await validateArtifact();
  } catch (err) {
    console.error(err.message || err);
    process.exit(1);
  }
}

main();
