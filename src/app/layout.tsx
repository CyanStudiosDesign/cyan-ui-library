import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme";
import Navbar from "@/site/navigation/Navbar";
import { branchedDocsNavigation, componentLinks, sectionLinks } from "@/registry/navigation";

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
          <Navbar
            componentLinks={componentLinks}
            sectionLinks={sectionLinks}
            docsSections={branchedDocsNavigation}
          />

          <main className="relative bg-canvas pt-20 text-fg">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
