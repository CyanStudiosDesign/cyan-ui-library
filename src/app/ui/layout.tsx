import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    absolute: "Cyan UI: React Component Library | Cyan Studios",
  },
  description:
    "Animated React component library for Next.js and Tailwind CSS, with soft sound and tactile feedback. Copy the TypeScript source and own it.",
  alternates: {
    canonical: "/ui",
  },
  openGraph: {
    type: "website",
    url: "https://cyancli.com/ui",
    title: "Cyan UI: React Component Library | Cyan Studios",
    description:
      "Animated React component library for Next.js and Tailwind CSS, with soft sound and tactile feedback. Copy the TypeScript source and own it.",
  },
};

export default function UiLayout({ children }: { children: ReactNode }) {
  return children;
}
