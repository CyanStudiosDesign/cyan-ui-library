"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  ChevronDown,
  CircleDot,
  Download,
  FileCode2,
  Hash,
  LayoutGrid,
  LayoutPanelTop,
  ListOrdered,
  Palette,
  RefreshCw,
  Terminal,
  Type,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible/Collapsible";
import Sidebar from "@/components/ui/sidebar/Sidebar";
import { SidebarProvider } from "@/components/providers/sidebar";
import { cn } from "@/lib/cn";
import { sectionLinks } from "@/site/docs/components/index";
import { componentDocs } from "@/registry/components";
import { componentCategories } from "@/registry/categories";

const SIDEBAR_SCROLL_KEY = "cyan-docs-sidebar-scroll";
const blockLinks = [
  {
    title: "Terminal Code",
    href: "/docs/component/terminal-code",
    icon: FileCode2,
  },
  {
    title: "Footer",
    href: "/docs/component/footer",
    icon: LayoutPanelTop,
  },
];
const blockSlugs = new Set<string>(componentCategories.blocks);

type DocsNavItem = {
  title: string;
  href: string;
  icon?: LucideIcon;
};

type DocsNavSection = {
  title: string;
  items: DocsNavItem[];
};

export function DocsSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);
  const sidebarSections: DocsNavSection[] = [
    {
      title: "Sections",
      items: sectionLinks.map((link) => ({
        ...link,
        icon: getSectionIcon(link.href),
      })),
    },
    {
      title: "TextAnimations",
      items: [
        {
          title: "Split Text",
          href: "/docs/text/split-text",
          icon: Type,
        },
        {
          title: "CountUp",
          href: "/docs/text/count-up",
          icon: Hash,
        },
        {
          title: "Circular Text",
          href: "/docs/text/circular-text",
          icon: CircleDot,
        },
        {
          title: "Rotating Text",
          href: "/docs/text/rotating-text",
          icon: RefreshCw,
        },
      ],
    },
    {
      title: "Animations",
      items: [
        {
          title: "Counter",
          href: "/docs/animate/counter",
          icon: ListOrdered,
        },
      ],
    },
    {
      title: "Blocks",
      items: blockLinks,
    },
    {
      title: "Components",
      items: componentDocs
        .filter((doc) => !blockSlugs.has(doc.slug))
        .map((doc) => ({
          title: doc.title,
          href: `/docs/component/${doc.slug}`,
        })),
    },
  ];

  useEffect(() => {
    const savedScrollPosition = sessionStorage.getItem(SIDEBAR_SCROLL_KEY);

    if (sidebarRef.current && savedScrollPosition) {
      sidebarRef.current.scrollTop = Number(savedScrollPosition);
    }
  }, []);

  function saveScrollPosition() {
    if (!sidebarRef.current) {
      return;
    }

    sessionStorage.setItem(
      SIDEBAR_SCROLL_KEY,
      String(sidebarRef.current.scrollTop)
    );
  }

  return (
    <SidebarProvider>
      <>
        <div className="relative z-30 w-full shrink-0 border-b border-border bg-canvas/95 backdrop-blur lg:hidden">
          <Collapsible open={mobileOpen} onOpenChange={setMobileOpen}>
            <div className="px-4 py-3">
              <CollapsibleTrigger
                aria-expanded={mobileOpen}
                className="flex h-11 w-full items-center justify-between rounded-xl border border-border bg-surface px-4 text-left hover:bg-subtle"
              >
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase">
                    Documentation
                  </span>
                  <span className="block truncate text-sm font-medium text-fg">
                    {getActiveTitle(pathname, sidebarSections)}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 text-fg-muted transition-transform duration-300",
                    mobileOpen && "rotate-180",
                  )}
                />
              </CollapsibleTrigger>
            </div>

            <CollapsibleContent>
              <nav
                aria-label="Mobile documentation navigation"
                className="no-scrollbar max-h-[60dvh] overflow-y-auto border-t border-border px-4 py-4"
              >
                <div className="space-y-5 pb-2">
                  {sidebarSections.map((section) => (
                    <section key={section.title}>
                      <h2 className="mb-2 px-2 text-[0.65rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase">
                        {section.title}
                      </h2>
                      <div
                        className={cn(
                          "grid gap-1",
                          section.title === "Components" && "grid-cols-2",
                        )}
                      >
                        {section.items.map((item) => {
                          const active = isActiveHref(pathname, item.href);
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              aria-current={active ? "page" : undefined}
                              onClick={() => setMobileOpen(false)}
                              className={cn(
                                "flex min-w-0 items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
                                active && "bg-secondary/10 text-secondary",
                              )}
                            >
                              {Icon ? (
                                <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                              ) : null}
                              <span className="truncate">{item.title}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              </nav>
            </CollapsibleContent>
          </Collapsible>
        </div>

        <Sidebar
          ref={sidebarRef}
          activeHref={pathname}
          ariaLabel="Documentation navigation"
          className="sticky top-12 hidden h-[calc(100vh-5rem)] lg:flex"
          contentClassName="px-4 py-4 sm:px-4"
          onScroll={saveScrollPosition}
          sections={sidebarSections}
          title="Docs"
        />
      </>
    </SidebarProvider>
  );
}

function isActiveHref(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getActiveTitle(
  pathname: string,
  sections: DocsNavSection[],
) {
  for (const section of sections) {
    const activeItem = section.items.find((item) =>
      isActiveHref(pathname, item.href),
    );
    if (activeItem) return activeItem.title;
  }

  return "Browse docs";
}

function getSectionIcon(href: string) {
  if (href.includes("installation")) return Download;
  if (href.includes("components")) return LayoutGrid;
  if (href.includes("theming")) return Palette;
  if (href.includes("cli")) return Terminal;
  return BookOpen;
}
