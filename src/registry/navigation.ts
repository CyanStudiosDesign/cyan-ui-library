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
  isNew?: boolean;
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
  ({ slug, title, isNew }) => ({
    title,
    href: `/docs/component/${slug}`,
    isNew,
  }),
);

const newlyAddedLinks: NavigationItem[] = componentLinks.filter(
  (item) => item.isNew,
);

const blockSlugs = new Set<string>(componentCategories.blocks);
const fluidSlugs = new Set<string>(componentCategories.fluid);
const textSlugs = new Set<string>(componentCategories.text);
const animateSlugs = new Set<string>(componentCategories.animate);

const textAnimationLinks: NavigationItem[] = [
  { title: "Split Text", href: "/docs/text/split-text", icon: "type" },
  { title: "CountUp", href: "/docs/text/count-up", icon: "hash" },
  { title: "Circular Text", href: "/docs/text/circular-text", icon: "circle" },
  { title: "Rotating Text", href: "/docs/text/rotating-text", icon: "refresh" },
];
const animationLinks: NavigationItem[] = [
  { title: "Counter", href: "/docs/animate/counter", icon: "list" },
];

export const docsNavigation: NavigationSection[] = [
  {
    title: "Sections",
    items: sectionLinks,
  },
  ...(newlyAddedLinks.length > 0
    ? [
        {
          title: "Newly Added",
          items: newlyAddedLinks,
        },
      ]
    : []),
  {
    title: "Text Animations",
    items: [
      ...componentLinks.filter((item) => textSlugs.has(getSlug(item.href))),
      ...textAnimationLinks.filter((item) => !componentLinks.some((link) => getSlug(link.href) === getSlug(item.href))),
    ],
  },
  {
    title: "Animations",
    items: [
      ...componentLinks.filter((item) => animateSlugs.has(getSlug(item.href))),
      ...animationLinks.filter((item) => !componentLinks.some((link) => getSlug(link.href) === getSlug(item.href))),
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
    title: "Fluid",
    items: componentLinks.filter((item) => fluidSlugs.has(getSlug(item.href))),
  },
  {
    title: "Components",
    items: componentLinks.filter(
      (item) =>
        !blockSlugs.has(getSlug(item.href)) &&
        !fluidSlugs.has(getSlug(item.href)) &&
        !textSlugs.has(getSlug(item.href)) &&
        !animateSlugs.has(getSlug(item.href)),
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
