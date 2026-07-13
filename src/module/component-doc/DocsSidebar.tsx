"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  BookOpen,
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
import Sidebar from "@/components/ui/sidebar/Sidebar";
import { SidebarProvider } from "@/components/ui/provider/SidebarProvider";
import { sectionLinks } from "@/module/component-doc/index";
import { componentDocs } from "@/module/content";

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
const blockSlugs = new Set(["terminal-code", "footer"]);

export function DocsSidebar() {
  const pathname = usePathname();
  const sidebarRef = useRef<HTMLElement>(null);
  const sidebarSections = [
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
    </SidebarProvider>
  );
}

function getSectionIcon(href: string) {
  if (href.includes("installation")) return Download;
  if (href.includes("components")) return LayoutGrid;
  if (href.includes("theming")) return Palette;
  if (href.includes("cli")) return Terminal;
  return BookOpen;
}
