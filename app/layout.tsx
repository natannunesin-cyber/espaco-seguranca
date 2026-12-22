import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ESPAÇO Segurança do Trabalho",
  description: "Sistema de Gestão em Segurança do Trabalho",
  manifest: "/manifest.json"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
