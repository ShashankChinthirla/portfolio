import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google"; // Import Oswald
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" }); // Configure Oswald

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
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="bg-zinc-950 text-zinc-100 antialiased selection:bg-white/20">
        {children}
      </body>
    </html>
  );
}