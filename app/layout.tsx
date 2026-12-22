import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Espaço Segurança do Trabalho | Cursos NRs e Serviços de SST",
  description: "Gestão de SST no eSocial, laudos técnicos e treinamentos de Normas Regulamentadoras em Maceió e região.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
