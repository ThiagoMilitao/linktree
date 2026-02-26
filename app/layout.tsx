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
  title: "Thiago Militão | Desenvolvedor Full Stack",
  description: "Conecte-se com Thiago Militão. Desenvolvedor Full Stack focado em performance e soluções modernas de software.",
  keywords: ["Thiago Militão", "Desenvolvedor", "Full Stack", "Next.js", "Portfólio", "Freelance"],
  authors: [{ name: "Thiago Militão" }],
  openGraph: {
    title: "Thiago Militão | Links",
    description: "Desenvolvedor Full Stack",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR"> 
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}
      >
        {children}
      </body>
    </html>
  );
}