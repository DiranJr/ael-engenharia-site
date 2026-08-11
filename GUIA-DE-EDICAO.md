# A&L Engenharia — guia rápido de edição

Este pacote contém o código-fonte completo da versão 4 do site institucional.

## Requisitos

- Node.js 22.13 ou superior
- npm
- Linux, macOS ou Windows com WSL para usar os scripts de compilação fornecidos

## Rodar o site localmente

```bash
npm ci
npm run dev
```

O terminal exibirá o endereço local para abrir no navegador.

## Compilar para produção

```bash
npm run build
npm run start
```

## Onde editar

- Conteúdo, seções, textos e componentes: `app/page.tsx`
- Cores, tipografia, espaçamento e responsividade: `app/globals.css`
- Título e metadados de SEO: `app/layout.tsx`
- Imagens, vídeo, favicon e manifesto: `public/`

## Trocar fotos sem alterar o código

Substitua o arquivo dentro de `public/` por outra imagem com exatamente o mesmo nome. Recomenda-se manter também a mesma proporção aproximada.

| Arquivo | Uso principal |
|---|---|
| `ael-logo-oficial.png` | Logo no cabeçalho e rodapé |
| `ael-hero.mp4` | Vídeo de abertura do site |
| `ael-20-anos.png` | Capa do vídeo e campanha de 20 anos |
| `ael-operacao-mineracao.png` | Obras, mineração e caso S11D |
| `frota-ael.jpg` | Frota e equipamentos |
| `equipe-ael.jpg` | Empresa, equipe e liderança |
| `clientes-ael.png` | Painel de logotipos de clientes |
| `gptw-ael-2025.jpg` | Notícia GPTW |
| `abril-azul-ael.jpg` | Ações sociais e ambientais |
| `mapa-brasil-para.png` | Mapa de atuação |
| `favicon.svg` | Ícone do navegador |

Se preferir usar nomes novos, coloque os arquivos em `public/` e altere os caminhos correspondentes em `app/page.tsx`.

## Observações importantes

- O Portal do Cliente e o A&L Assist são interfaces demonstrativas nesta versão.
- Os formulários ainda não enviam dados para um backend ou e-mail.
- A arquitetura utiliza Vinext, React, TypeScript, Tailwind CSS, Framer Motion, GSAP e Cloudflare Workers.
- Antes da hospedagem definitiva, configure domínio, analytics, política de privacidade, destino dos formulários e autenticação dos portais.

