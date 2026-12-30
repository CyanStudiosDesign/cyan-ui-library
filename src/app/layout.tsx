import type { Metadata } from "next";
import { Inter, Molle, Qahiri } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";

import { ClarityInit } from "@/components/providers/clarity";
import { ThemeProvider } from "@/components/providers/theme";
import { SoundProvider } from "@/components/providers/sound";
import { SiteFooter } from "@/site/ui/SiteFooter";
import { UiNavbar } from "@/site/ui/UiNavbar";

import { Analytics } from "@vercel/analytics/next";

const appFont = Inter({
  subsets: ["latin"],
  variable: "--font-app",
});

const molleFont = Molle({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-molle",
});

const qahiriFont = Qahiri({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-qahiri",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cyancli.com"),
  title: {
    default: "Cyan CLI: UI Components and Backend | Cyan Studios",
    template: "%s | Cyan Studios",
  },
  description:
    "One CLI to own your UI components and self-host your backend. Where your whole app starts from one command.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://cyancli.com",
    siteName: "Cyan Studios",
    title: "Cyan CLI: UI Components and Backend | Cyan Studios",
    description:
      "One CLI to own your UI components and self-host your backend. Where your whole app starts from one command.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyan CLI: UI Components and Backend | Cyan Studios",
    description:
      "One CLI to own your UI components and self-host your backend. Where your whole app starts from one command.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function CyanStudiosLogo() {
  return (
    <a
      href="https://studio.cyancli.com"
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2.5 whitespace-nowrap text-fg transition-opacity hover:opacity-80"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-7 shrink-0 sm:size-8"
        fill="currentColor"
      >
        <rect x="0" y="0" width="24" height="8" />
        <rect x="0" y="8" width="16" height="8" />
        <rect x="0" y="16" width="8" height="8" />
        <rect x="16" y="16" width="8" height="8" />
      </svg>
      <span className="whitespace-nowrap text-lg font-semibold tracking-tight sm:text-xl">
        Cyan Studios
      </span>
    </a>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${appFont.variable} ${molleFont.variable} ${qahiriFont.variable}`}
    >
      <body className={`${appFont.className} min-h-screen bg-canvas text-fg`}>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M4DBW8QV"
          strategy="afterInteractive"
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <ClarityInit />
        <Analytics />
        <ThemeProvider>
          <SoundProvider>
            <UiNavbar />

            <main className="relative bg-canvas pt-20 text-fg">{children}</main>

            <SiteFooter
              logo={<CyanStudiosLogo />}
              linkComponent={Link}
              copyrightText={`© ${new Date().getFullYear()} Cyan Studios. All rights reserved.`}
            />
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
