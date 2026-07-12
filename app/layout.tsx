import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// Importação do botão que criamos na raiz
import { WhatsAppButton } from "../components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Atualizado para o contexto real do portfólio dela
export const metadata: Metadata = {
  title: "Portfólio de Copywriting | Escrita Estratégica",
  description: "Transformando ideias em vendas. Explore cases de alta performance e conversão.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR" // Alterado para pt-BR (melhor para SEO local)
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        
        {/* O botão flutuante injetado globalmente */}
        <WhatsAppButton />
      </body>
    </html>
  );
}