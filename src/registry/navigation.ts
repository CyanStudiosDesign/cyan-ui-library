import { componentCategories, getComponentCategory } from "./categories";
import { componentDocs } from "./components";

export type NavigationIcon =
  | "book"
  | "circle"
  | "download"
  | "file-code"
  | "hash"
  | "layout-grid"
  | "layout-panel"
  | "list"
  | "palette"
  | "refresh"
  | "terminal"
  | "type";

export type NavigationItem = {
  title: string;
  href: string;
  icon?: NavigationIcon;
};

export type NavigationSection = {
  title: string;
  items: NavigationItem[];
};

export const sectionLinks: NavigationItem[] = [
  { title: "Introduction", href: "/docs/introduction", icon: "book" },
  { title: "Installation", href: "/docs/installation", icon: "download" },
  { title: "Components", href: "/docs/components", icon: "layout-grid" },
  { title: "Theming", href: "/docs/theming", icon: "palette" },
  { title: "CLI", href: "/docs/cli", icon: "terminal" },
];

export const componentLinks: NavigationItem[] = componentDocs.map(
  ({ slug, title }) => ({
    title,
    href: `/docs/component/${slug}`,
  }),
);

const blockSlugs = new Set<string>(componentCategories.blocks);

export const docsNavigation: NavigationSection[] = [
  {
    title: "Sections",
    items: sectionLinks,
  },
  {
    title: "Text animations",
    items: [
      { title: "Split Text", href: "/docs/text/split-text", icon: "type" },
      { title: "CountUp", href: "/docs/text/count-up", icon: "hash" },
      {
        title: "Circular Text",
        href: "/docs/text/circular-text",
        icon: "circle",
      },
      {
        title: "Rotating Text",
        href: "/docs/text/rotating-text",
        icon: "refresh",
      },
    ],
  },
  {
    title: "Animations",
    items: [
      { title: "Counter", href: "/docs/animate/counter", icon: "list" },
    ],
  },
  {
    title: "Blocks",
    items: componentLinks
      .filter((item) => blockSlugs.has(getSlug(item.href)))
      .map((item) => ({
        ...item,
        icon:
          getSlug(item.href) === "footer"
            ? ("layout-panel" as const)
            : ("file-code" as const),
      })),
  },
  {
    title: "Components",
    items: componentLinks.filter(
      (item) => !blockSlugs.has(getSlug(item.href)),
    ),
  },
];

const docsCategoryLabels = {
  inputs: "Inputs",
  navigation: "Navigation",
  feedback: "Feedback",
  layout: "Layout",
  display: "Display",
} as const;

export const branchedDocsNavigation: NavigationSection[] = [
  ...docsNavigation.filter(({ title }) => title !== "Components"),
  ...Object.entries(docsCategoryLabels).map(([category, title]) => ({
    title,
    items: componentLinks.filter(({ href }) => getComponentCategory(getSlug(href)) === category),
  })).filter(({ items }) => items.length > 0),
];

function getSlug(href: string) {
  return href.slice(href.lastIndexOf("/") + 1);
}
