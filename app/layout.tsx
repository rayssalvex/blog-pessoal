import "./globals.css";
import { ReactNode } from "react";
import Navbar from "../components/Navbar";
import { assets } from "./assets/assets";
import Image from "next/image";

export const metadata = {
  title: "Blog Pessoal",
  description: "Um blog pessoal simples feito com Next.js App Router",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col bg-purple-100 text-gray-900">
        <Navbar />
      <main className="flex-1 container mx-auto p-6 pt-24 pb-24">{children}</main>

        <footer className="fixed bottom-0 left-0 w-full bg-white shadow-inner p-4 flex items-center justify-center gap-4">
          <p className="text-sm text-black text-center">
            © {new Date().getFullYear()} - Blog Pessoal - Projeto 9 - Todos os
            direitos reservados. Developed by: Rayssa Alves
          </p>

          <div className="flex gap-3">
            <a
              href="https://github.com/rayssalvex"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={assets.github}
                alt="GitHub"
                width={24}
                height={24}
                className="hover:opacity-70"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/rayssa-santos-alves"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={assets.linkedin}
                alt="LinkedIn"
                width={24}
                height={24}
                className="hover:opacity-70"
              />
            </a>
            <a
              href="https://www.instagram.com/rayssalvex/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={assets.instagram}
                alt="Instagram"
                width={24}
                height={24}
                className="hover:opacity-70"
              />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
