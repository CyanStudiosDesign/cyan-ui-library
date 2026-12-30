import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    absolute: "Harbour Docs | Cyan Studios",
  },
  description:
    "Install Harbour with the Cyan CLI, then set up collections, access rules, auth, file storage, and REST or GraphQL APIs on PostgreSQL.",
  alternates: {
    canonical: "/harbour/docs",
  },
  openGraph: {
    type: "website",
    url: "https://cyancli.com/harbour/docs",
    title: "Harbour Docs | Cyan Studios",
    description:
      "Install Harbour with the Cyan CLI, then set up collections, access rules, auth, file storage, and REST or GraphQL APIs on PostgreSQL.",
  },
};

export default function HarbourDocsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
