import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme";
import { SoundProvider } from "@/components/providers/sound";
import { UiNavbar } from "@/site/ui/UiNavbar";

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
          <SoundProvider>
            <UiNavbar />

            <main className="relative bg-canvas pt-20 text-fg">{children}</main>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
