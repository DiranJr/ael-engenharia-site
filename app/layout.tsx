import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aelengenharia.com.br"),
  title: {
    default: "A&L Engenharia | 20 anos de Solidez Construtiva",
    template: "%s | A&L Engenharia",
  },
  description:
    "A&L Engenharia: soluções completas para mineração e infraestrutura no sul do Pará, com supressão vegetal, drenagem, terraplanagem, pavimentação asfáltica e locação de equipamentos.",
  keywords: [
    "A&L Engenharia",
    "engenharia",
    "supressão vegetal",
    "drenagem",
    "terraplanagem",
    "pavimentação asfáltica",
    "locação de equipamentos",
    "infraestrutura",
    "mineração",
    "Parauapebas",
  ],
  openGraph: {
    title: "A&L Engenharia — 20 anos de Solidez Construtiva",
    description: "Uma história construída com solidez. Um futuro sustentado pela confiança.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/ael-20-anos.png", width: 1600, height: 900, alt: "A&L Engenharia — 20 anos" }],
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.webmanifest",
  other: {
    "codex-preview": "development",
    "theme-color": "#005B3A",
  },
  icons: {
    icon: "/ael-logo-oficial.png",
    shortcut: "/ael-logo-oficial.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" type="image/png" href="/ael-logo-oficial.png" />
        <link rel="shortcut icon" href="/ael-logo-oficial.png" />
        <link rel="apple-touch-icon" href="/ael-logo-oficial.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
