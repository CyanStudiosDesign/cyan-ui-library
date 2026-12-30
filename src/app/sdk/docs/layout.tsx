import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    absolute: "Harbour SDK Docs | Cyan Studios",
  },
  description:
    "TypeScript SDK for Harbour with typed queries, autocomplete, automatic token refresh and realtime subscriptions. Zero runtime dependencies",
  alternates: {
    canonical: "/sdk/docs",
  },
  openGraph: {
    type: "website",
    url: "https://cyancli.com/sdk/docs",
    title: "Harbour SDK Docs | Cyan Studios",
    description:
      "TypeScript SDK for Harbour with typed queries, autocomplete, automatic token refresh and realtime subscriptions. Zero runtime dependencies",
  },
};

export default function SdkDocsLayout({ children }: { children: ReactNode }) {
  return children;
}
