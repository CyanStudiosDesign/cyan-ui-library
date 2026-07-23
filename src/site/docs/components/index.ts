import { componentDocs } from "@/registry/components";

export const sectionLinks = [
  { title: "Introduction", href: "/docs/introduction" },
  { title: "Installation", href: "/docs/installation" },
  { title: "Components", href: "/docs/components" },
  { title: "Theming", href: "/docs/theming" },
  { title: "CLI", href: "/docs/cli" },
];

export const componentLinks = componentDocs.map(({ slug, title }) => ({
  title,
  href: `/docs/component/${slug}`,
}));
