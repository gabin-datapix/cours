import type { Metadata } from "next";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gabin Verhille · Cours de maths, physique et IA autour de Nantes",
  description:
    "Cours particuliers de maths et de physique du collège au post-bac, et cours pour apprendre à utiliser l'IA. À domicile autour de Sautron et Nantes, ou en visio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${archivo.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh"><SmoothScroll />{children}</body>
    </html>
  );
}
