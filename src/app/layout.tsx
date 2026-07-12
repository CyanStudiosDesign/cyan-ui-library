import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Lightfall from "./Lightfall";

import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/module/layout/Navbar";
import Background from "@/module/home/Background";

const appFont = Inter({
  subsets: ["latin"],
  variable: "--font-app",
});

export const metadata: Metadata = {
  title: "Cyan UI Library",
  description:
    "An internal UI library for development and design within Cyan Studios",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={appFont.variable}>
      <body className={`${appFont.className} min-h-screen bg-canvas text-fg`}>
        <ThemeProvider>
          <Navbar />

          <main className="relative pt-18">
            <Background
              className="fixed inset-0 -z-10 w-full h-full"
              glow="right"
            />
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
