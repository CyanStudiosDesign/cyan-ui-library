import type { Metadata } from "next";
import { Noto_Serif, Roboto_Slab } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/providers/ThemeProvider";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme/ThemeToggle";

const headingOneFont = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-heading-one",
});

const paragraphFont = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-paragraph",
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
    <html
      lang="en"
      className={`${headingOneFont.variable} ${paragraphFont.variable}`}
    >
      <ThemeProvider>
        <body className="min-h-full bg-canvas">
          <nav className="sticky top-0 w-full h-12 flex px-8 items-center justify-end gap-4 bg-surface">
            <Link className="text-fg-muted text-sm" href="/">
              Home
            </Link>
            <Link className="text-fg-muted text-sm" href="/components/accordion">
              Components
            </Link>
            <Link className="text-fg-muted text-sm" href="/dev/sandbox">
              Sandbox
            </Link>
            <Link className="text-fg-muted text-sm" href="/dev/preview">
              Preview
            </Link>
            <Link className="text-fg-muted text-sm" href="/dev/docs">
              Docs
            </Link>
            <ThemeToggle />
          </nav>
          {children}
        </body>
      </ThemeProvider>
    </html>
  );
}
