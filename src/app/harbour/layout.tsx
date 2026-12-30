import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HarbourFullLogo } from "@/site/harbour/HarbourLogo";

export const metadata: Metadata = {
  title: {
    absolute: "Harbour: Self-Hosted Backend | Cyan Studios",
  },
  description:
    "Harbour is an open-source, self-hosted backend with PostgreSQL, a dashboard, auth, and generated APIs developed in Go. A single command to start your own backend.",
  alternates: {
    canonical: "/harbour",
  },
  openGraph: {
    type: "website",
    url: "https://cyancli.com/harbour",
    title: "Harbour: Self-Hosted Backend | Cyan Studios",
    description:
      "Harbour is an open-source, self-hosted backend with PostgreSQL, a dashboard, auth, and generated APIs developed in Go. A single command to start your own backend.",
  },
};

export default function HarbourLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <footer className="border-t border-border bg-canvas py-12 text-fg [[data-theme=dark]_&]:border-[#282828] [[data-theme=dark]_&]:bg-black [[data-theme=dark]_&]:text-[#f4f4f4]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-center px-[clamp(20px,5vw,64px)]">
          <HarbourFullLogo />
        </div>
      </footer>
    </>
  );
}
