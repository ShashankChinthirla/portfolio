import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Pure Inter
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Kondapalli Varun | Portfolio",
  description: "Java Aspirant & Full Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="bg-[#050505] text-neutral-200 antialiased selection:bg-white/20">
        {children}
      </body>
    </html>
  );
}