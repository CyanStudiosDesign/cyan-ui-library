"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, Box, Boxes, Search, Sparkles, Type } from "lucide-react";

import SearchCommand, {
  type SearchCommandItem,
} from "@/components/ui/search-command";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import GooeyNav from "@/site/navigation/gooey-nav";
import type { NavigationItem, NavigationSection } from "@/registry/navigation";
import { MobileDocsNavigation } from "@/site/docs/components/DocsNavigation";

function CyanMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="size-9 shrink-0"
      fill="none"
    >
      <circle cx="16" cy="16" r="16" fill="#17171a" />
      <path
        d="M19.27 2.90a13.5 13.5 0 0 1 9.83 9.83"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M29.10 19.27a13.5 13.5 0 0 1-9.83 9.83M12.73 29.10a13.5 13.5 0 0 1-9.83-9.83M2.90 12.73a13.5 13.5 0 0 1 9.83-9.83"
        stroke="#4c4c53"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M11.8 8.8v12l3.2-2.9 2.5 5.1 2.2-1.1-2.5-5 4.3-.1Z"
        fill="#fff"
        stroke="#070709"
        strokeWidth="0.85"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const navigation = [
  { label: "Documentation", href: "/docs/introduction" },
  { label: "Components", href: "/components" },
];

const searchJumps: SearchCommandItem[] = [
  { id: "jump-library", label: "Component library", href: "/docs/components", icon: <Boxes className="size-4" /> },
  { id: "jump-start", label: "Installation", href: "/docs/installation", icon: <BookOpen className="size-4" /> },
  { id: "jump-text", label: "Text animations", href: "/docs/text/split-text", icon: <Type className="size-4" /> },
  { id: "jump-motion", label: "Animations", href: "/docs/animate/counter", icon: <Sparkles className="size-4" /> },
  { id: "jump-theme", label: "Theming", href: "/docs/theming", icon: <Box className="size-4" /> },
  { id: "jump-cli", label: "CLI", href: "/docs/cli", icon: <Search className="size-4" /> },
];

function createSearchItems(
  sectionLinks: NavigationItem[],
  componentLinks: NavigationItem[],
): SearchCommandItem[] {
  return [
  ...sectionLinks.map((item) => ({
    id: `guide-${item.href}`,
    label: item.title,
    href: item.href,
    group: "Documentation",
    keywords: ["guide", "docs"],
    icon: <BookOpen className="size-4" />,
  })),
  {
    id: "text-split-text",
    label: "Split Text",
    href: "/docs/text/split-text",
    group: "Text animations",
    keywords: ["letters", "words", "motion"],
    icon: <Type className="size-4" />,
  },
  {
    id: "text-count-up",
    label: "CountUp",
    href: "/docs/text/count-up",
    group: "Text animations",
    keywords: ["number", "counter", "motion"],
    icon: <Type className="size-4" />,
  },
  {
    id: "text-circular-text",
    label: "Circular Text",
    href: "/docs/text/circular-text",
    group: "Text animations",
    keywords: ["circle", "rotation", "motion"],
    icon: <Type className="size-4" />,
  },
  {
    id: "text-rotating-text",
    label: "Rotating Text",
    href: "/docs/text/rotating-text",
    group: "Text animations",
    keywords: ["swap", "rotation", "motion"],
    icon: <Type className="size-4" />,
  },
  {
    id: "animation-counter",
    label: "Counter Animation",
    href: "/docs/animate/counter",
    group: "Animations",
    keywords: ["number", "count", "motion"],
    icon: <Sparkles className="size-4" />,
  },
  {
    id: "block-terminal-code",
    label: "Terminal Code",
    href: "/docs/component/terminal-code",
    group: "Blocks",
    keywords: ["cli", "install", "code"],
    icon: <Boxes className="size-4" />,
  },
  {
    id: "block-footer",
    label: "Footer",
    href: "/docs/component/footer",
    group: "Blocks",
    keywords: ["navigation", "links", "page"],
    icon: <Boxes className="size-4" />,
  },
  ...componentLinks.map((item) => ({
    id: `component-${item.href}`,
    label: item.title,
    href: item.href,
    group: "Components",
    keywords: ["component", "ui"],
    icon: <Box className="size-4" />,
  })),
  ];
}

type NavbarProps = {
  componentLinks: NavigationItem[];
  sectionLinks: NavigationItem[];
  docsSections: NavigationSection[];
};

export default function Navbar({
  componentLinks,
  sectionLinks,
  docsSections,
}: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const searchItems = useMemo(
    () => createSearchItems(sectionLinks, componentLinks),
    [componentLinks, sectionLinks],
  );
  const activeNavIndex = pathname.startsWith("/components")
    ? 1
    : pathname.startsWith("/docs")
    ? 0
    : -1;

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 12);

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });

    return () => window.removeEventListener("scroll", updateNavbar);
  }, []);

  return (
    <header
      data-theme={pathname === "/" ? "dark" : undefined}
      className={`fixed inset-x-0 top-0 z-50 h-20 border-b text-fg transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled
          ? "border-border bg-surface/95 shadow-lg backdrop-blur-xl"
          : "border-transparent bg-transparent backdrop-blur-none"
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center px-5 sm:px-8 lg:px-12 xl:px-16">
        <Link
          href="/"
          aria-label="Cyan UI home"
          className="flex shrink-0 items-center gap-2 text-fg transition-opacity hover:opacity-80"
        >
          <CyanMark />
          <span className="text-[21px] font-bold tracking-[-0.04em]">
            Cyan UI
          </span>
        </Link>

        <div className="hidden lg:ml-12 lg:block xl:ml-20">
          <GooeyNav
            key={pathname}
            items={navigation}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={activeNavIndex}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>

        <div className="ml-auto">
          <SearchCommand
            items={searchItems}
            jumpItems={searchJumps}
            shortcut="/"
            triggerLabel="Search documentation"
            onSelect={(item) => {
              if (item.href) router.push(item.href);
            }}
            triggerClassName="w-10 justify-center border-border bg-surface/80 px-0 text-fg-muted hover:bg-subtle hover:text-fg sm:w-auto sm:justify-start sm:px-3"
            panelClassName="border-border bg-surface text-fg"
            overlayClassName="bg-overlay"
            trigger={
              <>
                <Search aria-hidden="true" className="size-4 shrink-0" />
                <span className="hidden text-sm sm:inline">Search docs</span>
                <kbd className="ml-2 hidden rounded-md border border-border bg-subtle px-1.5 py-0.5 font-mono text-[0.65rem] text-fg-subtle sm:inline">
                  /
                </kbd>
              </>
            }
          />
        </div>

        {pathname !== "/" ? (
          <ThemeToggle className="ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-border bg-surface/80 p-0 text-fg-muted hover:bg-subtle hover:text-fg" />
        ) : null}

        <a
          href="https://github.com/CyanStudiosDesign/Npx_Cyan_Packages"
          className="ml-5 hidden items-center gap-2 text-[15px] text-fg-muted transition-colors hover:text-fg lg:inline-flex"
        >
          <GithubIcon />
          <span>Star Us</span>
        </a>

        {pathname === "/docs" || pathname.startsWith("/docs/") ? (
          <div className="ml-2 xl:hidden">
            <MobileDocsNavigation sections={docsSections} />
          </div>
        ) : (
        <div className="ml-2 lg:hidden">
          <details className="group relative">
            <summary
              aria-label="Open navigation menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-border text-fg transition hover:bg-subtle [&::-webkit-details-marker]:hidden"
            >
              <MenuIcon />
            </summary>

            <div className="absolute right-0 top-14 w-64 overflow-hidden rounded-2xl border border-border bg-surface/95 p-2 text-fg shadow-lg backdrop-blur-xl">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navigation.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="rounded-xl px-4 py-3 text-sm text-fg-muted transition hover:bg-subtle hover:text-fg"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="my-2 h-px bg-border" />
                <a
                  href="https://github.com"
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-fg-muted transition hover:bg-subtle hover:text-fg"
                >
                  <GithubIcon />
                  Star Us
                </a>
              </nav>
            </div>
          </details>
        </div>
        )}
      </div>
    </header>
  );
}
