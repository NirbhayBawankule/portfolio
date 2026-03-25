import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nirbhay Bawankule | Developer Portfolio",
  description: "Portfolio of Nirbhay Bawankule, a Backend Developer (Spring Boot) and DevOps Enthusiast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen bg-neutral-950 text-neutral-50 overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
