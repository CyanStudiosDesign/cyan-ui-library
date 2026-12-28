"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  BarChart3,
  Blocks,
  BookOpen,
  Boxes,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  FileText,
  Heart,
  HelpCircle,
  Home,
  Layers,
  LayoutTemplate,
  Palette,
  Search,
  Settings,
  Sparkles,
  Terminal,
  Type,
  Users,
  Volume2,
} from "lucide-react";
import SearchCommand, {
  type SearchCommandItem,
} from "@/components/ui/search-command";
import { CommandTabs } from "@/components/blocks/command-tabs";
import { GlassButton } from "@/components/blocks/glass-button";
import { Picker } from "@/components/blocks/picker";
import {
  StoryCards,
  type StoryCardItem,
} from "@/components/blocks/story-cards";
import { useTheme } from "@/components/providers/theme";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Transition } from "@/lib/animate";
import { playSound, useSoundEngine } from "@/lib/sound-engine";
import { cn } from "@/lib/cn";
import { componentDocs } from "@/registry/components";
import {
  componentLinks,
  sectionLinks,
  type NavigationItem,
} from "@/registry/navigation";
import { previewMap } from "@/registry/previews";

const searchJumps: SearchCommandItem[] = [
  {
    id: "jump-library",
    label: "All components",
    href: "/ui/components",
    icon: <Boxes className="size-4" />,
  },
  {
    id: "jump-blocks",
    label: "Blocks",
    href: "/ui/components?category=blocks",
    icon: <Boxes className="size-4" />,
  },
  {
    id: "jump-text",
    label: "Text animations",
    href: "/ui/components?category=text",
    icon: <Type className="size-4" />,
  },
  {
    id: "jump-motion",
    label: "Animations",
    href: "/ui/components?category=animate",
    icon: <Sparkles className="size-4" />,
  },
];

function buildSearchItems(): SearchCommandItem[] {
  return componentDocs
    .filter((doc) => doc.slug !== "footer")
    .map((doc) => ({
      id: `component-${doc.slug}`,
      label: doc.title,
      group: "Components",
      href: `/ui/components/${doc.slug}`,
      icon: <Boxes className="size-4" />,
    }));
}

function CyanMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="size-7 shrink-0"
      fill="none"
    >
      <rect width="32" height="32" rx="7" fill="#09090b" />
      <rect
        x="6.5"
        y="6.5"
        width="19"
        height="19"
        rx="5"
        stroke="#ffffff"
        strokeWidth="2.4"
      />
      <path
        d="M11.5 13L14.5 16L11.5 19"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 19H20.5"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
    </svg>
  );
}

type MegaCategory = {
  id: string;
  label: string;
  description: string;
  href?: string;
  icon: typeof Boxes;
  comingSoon?: boolean;
  featured: {
    badge: string;
    title: string;
    subtitle: string;
    href: string;
    accent: string;
  };
  items: {
    title: string;
    meta: string;
    href: string;
    isNew?: boolean;
  }[];
};

type NavSectionId = "ui-library" | "harbour" | "sdk" | "docs";

const MENUS_BY_NAV: Record<
  NavSectionId,
  {
    categories: MegaCategory[];
    jumps: { label: string; href: string; external?: boolean }[];
    footerHref: string;
    footerLabel: string;
  }
> = {
  "ui-library": {
    footerHref: "/ui/components",
    footerLabel: "Explore Components",
    jumps: [
      { label: "Home", href: "/ui" },
      { label: "Explore", href: "/ui/components" },
      { label: "Docs", href: "/docs" },
      {
        label: "Open Source",
        href: "https://github.com/CyanStudiosDesign/cyan-ui-library",
        external: true,
      },
    ],
    categories: [
      {
        id: "components",
        label: "Components",
        description: "Get creative. Make your favorite component your own.",
        href: "/ui/components",
        icon: Boxes,
        featured: {
          badge: "New #1",
          title: "Date Reel",
          subtitle: "3D Cylindrical Drum · Physics",
          href: "/ui/components/date-reel",
          accent: "from-sky-500/20 via-blue-500/10 to-transparent",
        },
        items: [
          {
            title: "Date Reel",
            meta: "Inputs · 3D Wheel",
            href: "/ui/components/date-reel",
            isNew: true,
          },
          {
            title: "Calendar",
            meta: "Inputs · Airbnb Range",
            href: "/ui/components/calendar",
            isNew: true,
          },
          {
            title: "Fluid Button",
            meta: "Blocks · Liquid Glass",
            href: "/ui/components/glass-button",
          },
          {
            title: "Picker",
            meta: "Blocks · Overlap",
            href: "/ui/components/picker",
          },
          {
            title: "Switch",
            meta: "Inputs · Drag Squish",
            href: "/ui/components/switch",
          },
          {
            title: "Depth Carousel",
            meta: "Display · 3D Deck",
            href: "/ui/components/depth-carousel",
            isNew: true,
          },
        ],
      },
      {
        id: "charts",
        label: "Graphs & Charts",
        description:
          "Interactive SVG charts with Counter readouts and spring motion.",
        href: "/ui/components?category=charts",
        icon: BarChart3,
        featured: {
          badge: "New",
          title: "Sankey Chart",
          subtitle: "Flow Ribbons · Highlighting",
          href: "/ui/components/sankey-chart",
          accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
        },
        items: [
          {
            title: "Sankey Chart",
            meta: "Charts · Flow",
            href: "/ui/components/sankey-chart",
            isNew: true,
          },
          {
            title: "Revenue Chart",
            meta: "Charts · Hyper KPI",
            href: "/ui/components/revenue-chart",
            isNew: true,
          },
          {
            title: "Funnel Chart",
            meta: "Charts · Conversion",
            href: "/ui/components/funnel-chart",
            isNew: true,
          },
          {
            title: "Scatter Chart",
            meta: "Charts · Multi-series",
            href: "/ui/components/scatter-chart",
            isNew: true,
          },
          {
            title: "Heatmap Chart",
            meta: "Charts · Activity",
            href: "/ui/components/heatmap-chart",
            isNew: true,
          },
          {
            title: "Bar Chart",
            meta: "Charts · Grouped & Pill",
            href: "/ui/components/ios-bar-chart",
          },
        ],
      },
      {
        id: "text",
        label: "Text",
        description:
          "Kinetic typography, curved marquees, and kinetic reveals.",
        href: "/ui/components?category=text",
        icon: Type,
        featured: {
          badge: "Trending #1",
          title: "Curved Marquee",
          subtitle: "SVG Path · Draggable",
          href: "/ui/components/curved-marquee",
          accent: "from-fuchsia-500/20 via-purple-500/10 to-transparent",
        },
        items: [
          {
            title: "Curved Marquee",
            meta: "Text · SVG Loop",
            href: "/ui/components/curved-marquee",
            isNew: true,
          },
          {
            title: "Fold Text",
            meta: "Text · 3D Fold",
            href: "/ui/components/fold-text",
            isNew: true,
          },
          {
            title: "Text Type",
            meta: "Text · Typewriter",
            href: "/ui/components/text-type",
            isNew: true,
          },
          {
            title: "Fuzzy Text",
            meta: "Text · Canvas Glitch",
            href: "/ui/components/fuzzy-text",
            isNew: true,
          },
          {
            title: "Split Text",
            meta: "Text · Reveal",
            href: "/ui/components/split-text",
          },
          {
            title: "Rotating Text",
            meta: "Text · Cycle",
            href: "/ui/components/rotating-text",
          },
        ],
      },
      {
        id: "templates",
        label: "Templates",
        description: "Full-page layouts and multi-section kits.",
        icon: LayoutTemplate,
        comingSoon: true,
        featured: {
          badge: "Coming soon",
          title: "Templates",
          subtitle: "Full-page kits arriving soon",
          href: "/ui/components",
          accent: "from-amber-500/15 via-orange-500/10 to-transparent",
        },
        items: [],
      },
    ],
  },
  harbour: {
    footerHref: "/docs/component/glass-button",
    footerLabel: "Explore all blocks",
    jumps: [
      { label: "Fluid Button", href: "/docs/component/glass-button" },
      { label: "Picker", href: "/docs/component/picker" },
      { label: "Code Block", href: "/docs/component/code-block" },
      { label: "Terminal Play", href: "/docs/component/terminal-play" },
    ],
    categories: [
      {
        id: "blocks",
        label: "Featured Blocks",
        description: "Composed interactive blocks ready to drop in.",
        icon: Blocks,
        featured: {
          badge: "Signature",
          title: "Fluid Button",
          subtitle: "Real-time optical refraction",
          href: "/docs/component/glass-button",
          accent: "from-cyan-500/30 via-blue-700/25 to-black",
        },
        items: [
          {
            title: "Fluid Button",
            meta: "Blocks · Optical",
            href: "/docs/component/glass-button",
          },
          {
            title: "Picker",
            meta: "Blocks · Emerge & Sound",
            href: "/docs/component/picker",
            isNew: true,
          },
          {
            title: "Code Block",
            meta: "Display · Prism",
            href: "/docs/component/code-block",
            isNew: true,
          },
          {
            title: "Terminal Play",
            meta: "Blocks · Scripted",
            href: "/docs/component/terminal-play",
          },
          {
            title: "Terminal Code",
            meta: "Blocks · Shell",
            href: "/docs/component/terminal-code",
          },
        ],
      },
      {
        id: "studios",
        label: "Feel & Sound",
        description: "Interactive audio and spring physics systems.",
        icon: Volume2,
        featured: {
          badge: "Engine",
          title: "Team Picker",
          subtitle: "Overlap · Emerge · Web Audio",
          href: "/docs/component/picker",
          accent: "from-emerald-500/25 via-teal-700/20 to-black",
        },
        items: [
          {
            title: "Picker",
            meta: "Blocks · Multi-select",
            href: "/docs/component/picker",
            isNew: true,
          },
          {
            title: "Action Button",
            meta: "Inputs · Async",
            href: "/docs/component/action-button",
          },
          {
            title: "Key Reveal",
            meta: "Inputs · Micro",
            href: "/docs/component/key-reveal",
          },
          {
            title: "Slider",
            meta: "Inputs · Wave",
            href: "/docs/component/slider",
          },
          {
            title: "Footer",
            meta: "Blocks · Layout",
            href: "/docs/component/footer",
          },
        ],
      },
    ],
  },
  sdk: {
    footerHref: "/docs/cli",
    footerLabel: "CLI reference",
    jumps: [
      { label: "npx Init", href: "/docs/installation/npx" },
      { label: "Global CLI", href: "/docs/installation/cyan" },
      { label: "CLI Docs", href: "/docs/cli" },
    ],
    categories: [
      {
        id: "cli",
        label: "Cyan CLI",
        description:
          "Scaffold and add component source directly into your app.",
        icon: Terminal,
        featured: {
          badge: "v1.1",
          title: "npx cyan-ui-library",
          subtitle: "Zero lock-in · Copy & own",
          href: "/docs/installation/npx",
          accent: "from-emerald-500/25 via-cyan-600/20 to-black",
        },
        items: [
          {
            title: "Use npx",
            meta: "CLI · One-off commands",
            href: "/docs/installation/npx",
          },
          {
            title: "Install cyan",
            meta: "CLI · Global binary",
            href: "/docs/installation/cyan",
          },
          {
            title: "CLI Reference",
            meta: "Commands · init & add",
            href: "/docs/cli",
          },
          {
            title: "Manual Setup",
            meta: "Guide · Copy source",
            href: "/docs/installation",
          },
        ],
      },
      {
        id: "engines",
        label: "Core Engines",
        description: "Shared utilities powering sound, tempo, and presence.",
        icon: Cpu,
        featured: {
          badge: "Architecture",
          title: "Unified Feel System",
          subtitle: "Tokens · Animate · Sound",
          href: "/docs/theming",
          accent: "from-blue-500/25 via-indigo-600/20 to-black",
        },
        items: [
          {
            title: "Feel Tokens",
            meta: "CSS · Duration & Easing",
            href: "/docs/theming",
          },
          {
            title: "Sound Engine",
            meta: "Web Audio · Zero deps",
            href: "/docs/component/picker",
          },
          {
            title: "Presence & Emerge",
            meta: "lib/animate · liquid-emerge",
            href: "/docs/component/select",
          },
          {
            title: "Glass Optics",
            meta: "WebGL · Refraction",
            href: "/docs/component/glass-button",
          },
        ],
      },
    ],
  },
  docs: {
    footerHref: "/docs/introduction",
    footerLabel: "Read documentation",
    jumps: [
      { label: "Introduction", href: "/docs/introduction" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Theming", href: "/docs/theming" },
      { label: "CLI", href: "/docs/cli" },
    ],
    categories: [
      {
        id: "getting-started",
        label: "Getting Started",
        description: "Everything you need to install and configure Cyan UI.",
        icon: FileText,
        featured: {
          badge: "Start Here",
          title: "Introduction",
          subtitle: "Architecture & philosophy",
          href: "/docs/introduction",
          accent: "from-sky-500/25 via-slate-800/30 to-black",
        },
        items: [
          {
            title: "Introduction",
            meta: "Overview · Philosophy",
            href: "/docs/introduction",
          },
          {
            title: "Installation",
            meta: "Setup · Next & Vite",
            href: "/docs/installation",
          },
          {
            title: "Use npx",
            meta: "Quickstart · No install",
            href: "/docs/installation/npx",
          },
          {
            title: "Install cyan",
            meta: "Global · Short CLI",
            href: "/docs/installation/cyan",
          },
        ],
      },
      {
        id: "tokens-theming",
        label: "Theming & Tokens",
        description: "Customize colors, radius, and tactile motion tokens.",
        icon: Palette,
        featured: {
          badge: "Tokens",
          title: "Theming Guide",
          subtitle: "Light, dark & feel variables",
          href: "/docs/theming",
          accent: "from-amber-500/20 via-rose-600/15 to-black",
        },
        items: [
          {
            title: "Theming",
            meta: "CSS · Semantic tokens",
            href: "/docs/theming",
          },
          {
            title: "CLI Reference",
            meta: "Commands · Registry",
            href: "/docs/cli",
          },
          {
            title: "All Components",
            meta: "Index · 70+ items",
            href: "/docs/components",
          },
        ],
      },
    ],
  },
};

const NAV_ITEMS: readonly {
  id: NavSectionId;
  label: string;
  href: string;
  hasDropdown?: boolean;
}[] = [
  {
    id: "ui-library",
    label: "UI Library",
    href: "/ui/components",
    hasDropdown: true,
  },
  { id: "harbour", label: "Harbour", href: "/harbour", hasDropdown: true },
  { id: "sdk", label: "SDK", href: "/documentation/cli", hasDropdown: true },
  { id: "docs", label: "Docs", href: "/docs", hasDropdown: false },
];

type ResourceMenuConfig = {
  items: {
    label: string;
    description: string;
    href?: string;
    external?: boolean;
    comingSoon?: boolean;
    icon: typeof Home;
  }[];
  card: {
    badge: string;
    title: string;
    description: string;
    href: string;
    filename: string;
    snippet: string;
  };
};

const COMPACT_RESOURCE_MENUS: Partial<
  Record<NavSectionId, ResourceMenuConfig>
> = {
  harbour: {
    items: [
      {
        label: "Home",
        description: "Backend runtime overview",
        href: "/harbour",
        icon: Home,
      },
      {
        label: "Docs",
        description: "Routes, auth & queues",
        href: "/harbour/docs",
        icon: BookOpen,
      },
      {
        label: "Open Source",
        description: "Runtime source on GitHub",
        href: "https://github.com/CyanStudiosDesign/Harbour",
        external: true,
        icon: Code2,
      },
      {
        label: "FAQ",
        description: "Hosting & licensing",
        href: "/harbour/faq",
        icon: HelpCircle,
      },
      {
        label: "Community",
        description: "Built with Harbour",
        comingSoon: true,
        icon: Users,
      },
    ],
    card: {
      badge: "CLI",
      title: "Harbour runtime →",
      description:
        "Scaffold a typed edge backend with routes, auth, and queues.",
      href: "/harbour",
      filename: "terminal",
      snippet: "cyan create backend",
    },
  },
  sdk: {
    items: [
      {
        label: "Home",
        description: "Cyan CLI & SDK overview.",
        href: "/sdk",
        icon: Home,
      },
      {
        label: "Docs",
        description: "Client, auth, storage & server API.",
        href: "/sdk/docs",
        icon: BookOpen,
      },
      {
        label: "Open Source",
        description: "Inspect the CLI package and registry.",
        href: "https://github.com/CyanStudiosDesign/Cyan-CLI",
        external: true,
        icon: Code2,
      },
      {
        label: "FAQ",
        description: "Aliases, tokens, and manual installs.",
        href: "/sdk/faq",
        icon: HelpCircle,
      },
      {
        label: "Community",
        description: "Plugins, presets, and community kits.",
        comingSoon: true,
        icon: Users,
      },
    ],
    card: {
      badge: "CLI v1.1",
      title: "Cyan SDK & CLI →",
      description:
        "Scaffold components and feel tokens directly into your app.",
      href: "/docs/installation/npx",
      filename: "cyan.config.json",
      snippet: `{\n  "style": "cyan-default",\n  "sound": true,\n  "tempo": "default",\n  "aliases": {\n    "components": "@/components"\n  }\n}`,
    },
  },
};

const UI_LIBRARY_NAV_COL = [
  {
    label: "Home",
    description: "Overview of Cyan UI & tactile motion.",
    href: "/ui",
    icon: Home,
  },
  {
    label: "Docs",
    description: "Guides, tokens, and API reference.",
    href: "/ui/docs",
    icon: BookOpen,
  },
  {
    label: "Open Source",
    description: "Source code & packages on GitHub.",
    href: "https://github.com/CyanStudiosDesign/cyan-ui-library",
    external: true,
    icon: Code2,
  },
  {
    label: "Explore",
    description: "Browse all interactive components.",
    href: "/ui/components",
    icon: Compass,
  },
] as const;

const UI_LIBRARY_CAT_COL = [
  {
    label: "Components",
    description: "Interactive inputs, blocks & controls.",
    href: "/ui/components",
    icon: Boxes,
  },
  {
    label: "Application Kit",
    description: "Chatter, maps & filter, AI chat & glass.",
    href: "/ui/kit",
    icon: BarChart3,
  },
  {
    label: "Templates",
    description: "Full-page layouts and section kits.",
    comingSoon: true,
    icon: LayoutTemplate,
  },
  {
    label: "Effects",
    description: "Heart bursts, kinetic text & micro-interactions.",
    href: "/ui/components?category=effect",
    icon: Heart,
  },
] as const;

const UI_LIBRARY_STORIES = [
  {
    slug: "picker",
    title: "Picker",
    subtitle: "Fluid Multi-Avatar Picker",
    badge: "Featured",
    href: "/ui/components/picker",
  },
  {
    slug: "radial-chart",
    title: "Radial Chart",
    subtitle: "Concentric Ring Metrics",
    badge: "Featured",
    href: "/ui/components/radial-chart",
  },
  {
    slug: "text-type",
    title: "Text Type",
    subtitle: "Kinetic Typewriter",
    badge: "Featured",
    href: "/ui/components/text-type",
  },
  {
    slug: "glass-button",
    title: "Fluid Button",
    subtitle: "Liquid Glass Optics",
    badge: "Featured",
    href: "/ui/components/glass-button",
  },
] as const;

export function UiNavbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsScreen, setSettingsScreen] = useState<
    "root" | "appearance" | "sound"
  >("root");
  const settingsRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const { volume, setVolume } = useSoundEngine();
  const [activeNav, setActiveNav] = useState<NavSectionId>("ui-library");
  const [activeCatId, setActiveCatId] = useState<string>("components");
  const [tab, setTab] = useState<"trending" | "new">("trending");
  const [hoveredEntryHref, setHoveredEntryHref] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const contentMeasureRef = useRef<HTMLDivElement>(null);
  const [measuredHeight, setMeasuredHeight] = useState<number | undefined>(
    undefined
  );
  const searchItems = useMemo(() => buildSearchItems(), []);

  const navMenu = MENUS_BY_NAV[activeNav];
  const compactMenu = COMPACT_RESOURCE_MENUS[activeNav];
  const activeCategory =
    navMenu.categories.find((c) => c.id === activeCatId) ??
    navMenu.categories[0];

  const displayedItems = useMemo(() => {
    if (tab === "new") {
      const onlyNew = activeCategory.items.filter((i) => i.isNew);
      return onlyNew.length ? onlyNew : activeCategory.items;
    }
    return activeCategory.items;
  }, [activeCategory, tab]);

  const centerItem =
    displayedItems.find((i) => i.href === hoveredEntryHref) ??
    displayedItems[0];

  function openMenu(navId: NavSectionId) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (navId !== activeNav) {
      setActiveNav(navId);
      setActiveCatId(MENUS_BY_NAV[navId].categories[0].id);
      setHoveredEntryHref(null);
    }
    if (!menuOpen) {
      setMenuOpen(true);
    }
  }

  function scheduleClose() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setMenuOpen(false);
    }, 120);
  }

  useLayoutEffect(() => {
    const el = contentMeasureRef.current;
    if (!el || !menuOpen) return;
    const update = () => setMeasuredHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [menuOpen, activeNav, activeCatId, tab]);

  useEffect(() => {
    if (!menuOpen) setMeasuredHeight(undefined);
  }, [menuOpen]);

  const storyItems = useMemo<StoryCardItem[]>(
    () =>
      UI_LIBRARY_STORIES.map((story) => {
        const doc = componentDocs.find((d) => d.slug === story.slug);
        const previewKey = doc?.examples[0]?.previewKey;
        const StoryPreview = previewKey ? previewMap[previewKey] : undefined;

        return {
          id: story.slug,
          title: story.title,
          badge: story.badge,
          href: story.href,
          content:
            story.slug === "picker" ? (
              <div className="pointer-events-none flex w-full scale-[0.58] items-start justify-center origin-top pt-1">
                <Picker open align="center" overlap={10} />
              </div>
            ) : StoryPreview ? (
              <div className="pointer-events-none flex w-full scale-[0.68] items-center justify-center origin-center">
                <Suspense fallback={null}>
                  <StoryPreview />
                </Suspense>
              </div>
            ) : (
              <span className="text-sm font-medium text-fg-muted">
                {story.title}
              </span>
            ),
        };
      }),
    []
  );

  useEffect(() => {
    if (!settingsOpen) {
      const t = window.setTimeout(() => setSettingsScreen("root"), 180);
      return () => window.clearTimeout(t);
    }

    const onPointerDown = (e: PointerEvent) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(e.target as Node)
      ) {
        setSettingsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSettingsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [settingsOpen]);

  return (
    <>
      <Transition
        show={menuOpen}
        type="fade"
        duration={180}
        className="pointer-events-none fixed inset-0 top-16 z-40 bg-black/45 backdrop-blur-sm"
      >
        <div className="h-full w-full" />
      </Transition>

      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-border bg-canvas/70 text-fg backdrop-blur-xl"
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={() => playSound("click")}
              className="flex items-center gap-2.5 py-2 text-sm font-semibold tracking-tight text-fg transition-opacity hover:opacity-85"
            >
              <CyanMark />
              <span>Cyan CLI</span>
            </Link>

            <span
              aria-hidden="true"
              className="text-sm text-fg-subtle select-none"
            >
              /
            </span>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = menuOpen && activeNav === item.id;
                const sharedClass = cn(
                  "inline-flex items-center gap-1 rounded-xl px-3 py-2 text-[13px] leading-none transition-colors cursor-pointer",
                  isActive ? "bg-subtle text-fg" : "text-fg-muted hover:text-fg"
                );
                const labelContent = (
                  <>
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-3 translate-y-[1px] text-fg-subtle transition-transform duration-150",
                          isActive && "rotate-180 text-fg"
                        )}
                      />
                    )}
                  </>
                );

                if (!item.hasDropdown) {
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onMouseEnter={() => setMenuOpen(false)}
                      onClick={() => {
                        playSound("click");
                        setMenuOpen(false);
                      }}
                      className={cn(sharedClass, "group relative")}
                    >
                      {labelContent}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 bottom-1 h-[1.5px] origin-right scale-x-0 rounded-full bg-fg transition-transform duration-300 ease-[cubic-bezier(0.22,1.28,0.36,1)] group-hover:origin-left group-hover:scale-x-100"
                      />
                    </Link>
                  );
                }

                if (item.id === "ui-library") {
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => openMenu(item.id)}
                      onFocus={() => openMenu(item.id)}
                      onClick={() => {
                        playSound("click");
                        if (menuOpen && activeNav === item.id) {
                          setMenuOpen(false);
                        } else {
                          openMenu(item.id);
                        }
                      }}
                      className={sharedClass}
                    >
                      {labelContent}
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => openMenu(item.id)}
                    onFocus={() => openMenu(item.id)}
                    onClick={() => playSound("click")}
                    className={sharedClass}
                  >
                    {labelContent}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <SearchCommand
              items={searchItems}
              jumpItems={searchJumps}
              shortcut="/"
              triggerLabel="Search documentation"
              onSelect={(item) => {
                if (item.href) router.push(item.href);
              }}
              triggerClassName="h-9 w-9 justify-center rounded-xl border-border bg-subtle/60 px-0 text-fg-muted hover:border-border-strong hover:bg-subtle hover:text-fg sm:w-auto sm:justify-start sm:px-3"
              panelClassName="border-border bg-surface text-fg"
              overlayClassName="bg-black/70"
              trigger={
                <>
                  <Search aria-hidden="true" className="size-4 shrink-0" />
                  <span className="hidden text-sm sm:inline">Search docs</span>
                  <kbd className="ml-2 hidden rounded-md border border-border bg-canvas px-1.5 py-0.5 font-mono text-[0.65rem] text-fg-muted sm:inline">
                    /
                  </kbd>
                </>
              }
            />

            <GlassButton
              asChild
              material="tinted"
              color="#0ea5e9"
              size="md"
              icon={<GithubIcon />}
              onClick={() => playSound("click")}
            >
              <a
                href="https://github.com/CyanStudiosDesign/cyan-ui-library"
                target="_blank"
                rel="noreferrer"
              >
                Star Us
              </a>
            </GlassButton>

            {/* Settings Cog + Sliding Stack Menu (Desktop) */}
            <div ref={settingsRef} className="relative hidden md:block">
              <GlassButton
                material="clear"
                tint={1}
                size="sm"
                interaction="static"
                wobble={0.15}
                pull={false}
                aria-label="Settings"
                aria-expanded={settingsOpen}
                onClick={() => {
                  playSound("click");
                  setSettingsOpen((v) => !v);
                  setMenuOpen(false);
                }}
                className={cn(
                  "!h-9 !w-9 !min-w-9 !rounded-xl !px-0 !text-fg-muted hover:!text-fg",
                  settingsOpen && "!text-fg"
                )}
              >
                <Settings
                  className={cn(
                    "size-4 transition-transform duration-300",
                    settingsOpen && "rotate-45"
                  )}
                />
              </GlassButton>

              <Transition
                show={settingsOpen}
                type={["fade", "slideDown", "scale"]}
                duration={180}
                scale={0.96}
                distance={6}
                origin="top right"
                className="absolute right-0 top-full z-50 mt-4 w-72 overflow-hidden rounded-2xl border border-border bg-canvas text-fg shadow-[2px_4px_12px_rgba(0,0,0,0.08)]"
              >
                <div data-glass-backdrop className="relative overflow-hidden">
                  <div
                    className="flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      width: "200%",
                      transform:
                        settingsScreen === "root"
                          ? "translateX(0%)"
                          : "translateX(-50%)",
                    }}
                  >
                    {/* Screen 1: Root Settings Menu */}
                    <div className="w-1/2 shrink-0 p-1.5">
                      <div className="px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-fg-subtle">
                        Preferences
                      </div>

                      <div className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm">
                        <span className="flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-lg bg-subtle text-fg-muted">
                            <Palette className="size-3.5" />
                          </span>
                          <span className="font-medium text-fg">Theme</span>
                        </span>
                        <ThemeToggle />
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          playSound("tick", { volume: 0.35 });
                          setSettingsScreen("sound");
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors hover:bg-subtle/70 cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-lg bg-subtle text-fg-muted">
                            <Volume2 className="size-3.5" />
                          </span>
                          <span className="font-medium text-fg">Sound</span>
                        </span>
                        <span className="flex items-center gap-1 text-xs tabular-nums text-fg-muted">
                          <span>{Math.round(volume * 100)}%</span>
                          <ChevronRight className="size-3.5 text-fg-subtle" />
                        </span>
                      </button>

                      <Link
                        href="/ui/wishlist"
                        onClick={() => {
                          playSound("click");
                          setSettingsOpen(false);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-sm transition-colors hover:bg-subtle/70"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-lg bg-subtle text-fg-muted">
                            <Heart className="size-3.5" />
                          </span>
                          <span className="font-medium text-fg">Wishlist</span>
                        </span>
                        <ChevronRight className="size-3.5 text-fg-subtle" />
                      </Link>

                      <div className="mt-3 border-t border-border pt-3">
                        <GlassButton
                          asChild
                          material="clear"
                          tint={1}
                          backdrop="[data-glass-backdrop]"
                          size="sm"
                          wobble={0.15}
                          pull={false}
                          interaction="static"
                          className="!h-auto !w-full flex !rounded-xl !px-2.5 !py-2 !text-fg"
                        >
                          <Link
                            href="/docs"
                            onClick={() => {
                              playSound("click");
                              setSettingsOpen(false);
                            }}
                          >
                            <span className="flex w-full items-center justify-between gap-2 text-left text-sm">
                              <span className="flex items-center gap-2.5">
                                <span className="flex size-7 items-center justify-center rounded-lg bg-subtle text-fg-muted">
                                  <BookOpen className="size-3.5" />
                                </span>
                                <span className="font-medium text-fg">
                                  Documentation
                                </span>
                              </span>
                              <ChevronRight className="size-3.5 text-fg-subtle" />
                            </span>
                          </Link>
                        </GlassButton>
                      </div>
                    </div>

                    {/* Screen 2: Detail Screen (Appearance or Sound) */}
                    <div className="w-1/2 shrink-0 p-2">
                      <div className="mb-2 flex items-center gap-2 border-b border-border pb-2">
                        <button
                          type="button"
                          onClick={() => {
                            playSound("tick", { volume: 0.35 });
                            setSettingsScreen("root");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg px-1.5 py-1 text-xs font-medium text-fg-muted transition-colors hover:bg-subtle hover:text-fg cursor-pointer"
                        >
                          <ChevronLeft className="size-3.5" />
                          <span>Back</span>
                        </button>
                        <span className="text-xs font-semibold text-fg">
                          Sound
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 px-2 py-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-fg">
                            Master Volume
                          </span>
                          <span className="font-mono text-fg-muted">
                            {Math.round(volume * 100)}%
                          </span>
                        </div>
                        <Slider
                          ariaLabel="Navbar master volume"
                          min={0}
                          max={100}
                          step={5}
                          height={30}
                          restHeight={8}
                          bars={18}
                          value={Math.round(volume * 100)}
                          onChange={(next) => setVolume(next / 100)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Transition>
            </div>

            {/* Mobile Full-Screen Menu Trigger (Replaces Settings Icon on < md) */}
            <div className="md:hidden">
              <GlassButton
                material="clear"
                tint={1}
                size="sm"
                interaction="static"
                wobble={0.15}
                pull={false}
                aria-label="Open navigation menu"
                aria-expanded={mobileNavOpen}
                onClick={() => {
                  playSound("click");
                  setMobileNavOpen(true);
                }}
                className="!h-9 !w-9 !min-w-9 !rounded-xl !px-0 !text-fg-muted hover:!text-fg"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="2.5"
                    y1="6.5"
                    x2="15.5"
                    y2="6.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="2.5"
                    y1="11.5"
                    x2="15.5"
                    y2="11.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </GlassButton>

              <Sheet
                side="top"
                open={mobileNavOpen}
                onOpenChange={setMobileNavOpen}
              >
                <SheetContent className="flex !h-[100dvh] !max-h-[100dvh] w-full flex-col justify-between overflow-y-auto border-0 bg-canvas p-5 pt-6 text-fg">
                  <div>
                    <SheetHeader className="sr-only">
                      <SheetTitle>Navigation</SheetTitle>
                    </SheetHeader>

                    <Accordion
                      type="single"
                      defaultValue="ui-library"
                      className="w-full"
                    >
                      <AccordionItem value="ui-library">
                        <AccordionTrigger className="py-2.5 text-sm font-medium text-fg">
                          UI Library
                        </AccordionTrigger>
                        <AccordionContent className="pb-2">
                          <div className="flex flex-col gap-1 pl-2">
                            {[
                              ...UI_LIBRARY_NAV_COL,
                              ...UI_LIBRARY_CAT_COL,
                            ].map((item) => {
                              if (!("href" in item) || !item.href) return null;
                              return (
                                <Link
                                  key={item.label}
                                  href={item.href}
                                  target={
                                    "external" in item && item.external
                                      ? "_blank"
                                      : undefined
                                  }
                                  rel={
                                    "external" in item && item.external
                                      ? "noreferrer"
                                      : undefined
                                  }
                                  onClick={() => {
                                    playSound("click");
                                    setMobileNavOpen(false);
                                  }}
                                  className="rounded-lg px-2.5 py-2 text-sm text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
                                >
                                  {item.label}
                                </Link>
                              );
                            })}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="harbour">
                        <AccordionTrigger className="py-2.5 text-sm font-medium text-fg">
                          Harbour
                        </AccordionTrigger>
                        <AccordionContent className="pb-2">
                          <div className="flex flex-col gap-1 pl-2">
                            {(COMPACT_RESOURCE_MENUS.harbour?.items ?? []).map(
                              (item) => {
                                if (!item.href) return null;
                                return (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    target={item.external ? "_blank" : undefined}
                                    rel={
                                      item.external ? "noreferrer" : undefined
                                    }
                                    onClick={() => {
                                      playSound("click");
                                      setMobileNavOpen(false);
                                    }}
                                    className="rounded-lg px-2.5 py-2 text-sm text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
                                  >
                                    {item.label}
                                  </Link>
                                );
                              }
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="sdk">
                        <AccordionTrigger className="py-2.5 text-sm font-medium text-fg">
                          SDK
                        </AccordionTrigger>
                        <AccordionContent className="pb-2">
                          <div className="flex flex-col gap-1 pl-2">
                            {(COMPACT_RESOURCE_MENUS.sdk?.items ?? []).map(
                              (item) => {
                                if (!item.href) return null;
                                return (
                                  <Link
                                    key={item.label}
                                    href={item.href}
                                    target={item.external ? "_blank" : undefined}
                                    rel={
                                      item.external ? "noreferrer" : undefined
                                    }
                                    onClick={() => {
                                      playSound("click");
                                      setMobileNavOpen(false);
                                    }}
                                    className="rounded-lg px-2.5 py-2 text-sm text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
                                  >
                                    {item.label}
                                  </Link>
                                );
                              }
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </div>

                  {/* Settings (Theme & Sound) + Documentation & Wishlist with separators */}
                  <div className="mt-6 divide-y divide-border border-t border-border">
                    <div className="flex items-center justify-between py-3 text-sm">
                      <span className="flex items-center gap-2.5">
                        <Palette className="size-4 text-fg-muted" />
                        <span className="font-medium text-fg">Theme</span>
                      </span>
                      <ThemeToggle />
                    </div>

                    <div className="space-y-2 py-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2.5">
                          <Volume2 className="size-4 text-fg-muted" />
                          <span className="font-medium text-fg">Sound</span>
                        </span>
                        <span className="font-mono text-xs text-fg-muted">
                          {Math.round(volume * 100)}%
                        </span>
                      </div>
                      <Slider
                        ariaLabel="Mobile master volume"
                        min={0}
                        max={100}
                        step={5}
                        height={28}
                        restHeight={8}
                        bars={18}
                        value={Math.round(volume * 100)}
                        onChange={(next) => setVolume(next / 100)}
                      />
                    </div>

                    <Link
                      href="/docs"
                      onClick={() => {
                        playSound("click");
                        setMobileNavOpen(false);
                      }}
                      className="flex items-center justify-between py-3 text-sm text-fg"
                    >
                      <span className="flex items-center gap-2.5">
                        <BookOpen className="size-4 text-fg-muted" />
                        <span className="font-medium">Documentation</span>
                      </span>
                      <ChevronRight className="size-4 text-fg-subtle" />
                    </Link>

                    <Link
                      href="/ui/wishlist"
                      onClick={() => {
                        playSound("click");
                        setMobileNavOpen(false);
                      }}
                      className="flex items-center justify-between py-3 text-sm text-fg"
                    >
                      <span className="flex items-center gap-2.5">
                        <Heart className="size-4 text-fg-muted" />
                        <span className="font-medium">Wishlist</span>
                      </span>
                      <ChevronRight className="size-4 text-fg-subtle" />
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        <Transition
          show={menuOpen}
          type={["fade", "slideDown", "scale"]}
          duration={180}
          scale={0.98}
          distance={6}
          origin="top center"
          className="pointer-events-none absolute inset-x-0 top-full z-50 mx-auto flex justify-center px-4"
        >
          <div
            onMouseEnter={() => {
              if (closeTimerRef.current) {
                window.clearTimeout(closeTimerRef.current);
                closeTimerRef.current = null;
              }
            }}
            className="pointer-events-auto pt-2"
          >
            <div
              style={{
                width:
                  activeNav === "harbour"
                    ? "min(840px, calc(100vw - 2rem))"
                    : compactMenu
                    ? "min(740px, calc(100vw - 2rem))"
                    : "min(920px, calc(100vw - 2rem))",
                height: measuredHeight,
                transition:
                  "width 380ms cubic-bezier(0.34, 1.38, 0.64, 1), height 380ms cubic-bezier(0.34, 1.38, 0.64, 1)",
              }}
              data-glass-backdrop
              className="overflow-hidden rounded-3xl border border-border bg-canvas text-fg shadow-[2px_4px_12px_rgba(0,0,0,0.08)]"
            >
              <div ref={contentMeasureRef}>
                <Transition
                  key={activeNav}
                  show
                  type={["fade", "scale"]}
                  duration={160}
                  scale={0.985}
                >
                  {compactMenu ? (
                    <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-[260px_1fr]">
                      <div className="flex flex-col gap-1 p-1">
                        {compactMenu.items.map((item) => {
                          const Icon = item.icon;
                          const rowContent = (
                            <>
                              <GlassButton
                                asChild
                                material="clear"
                                tint={1}
                                backdrop="[data-glass-backdrop]"
                                size="sm"
                                interaction="follow"
                                shadow={0}
                                refraction={0.35}
                                className="!h-9 !w-9 !min-w-9 !rounded-xl !px-0 shrink-0 !text-fg"
                              >
                                <span>
                                  <Icon className="size-4" />
                                </span>
                              </GlassButton>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-2 text-sm font-medium text-fg">
                                  {item.label}
                                  {item.comingSoon && (
                                    <span className="rounded-full border border-border bg-subtle px-2 py-0.5 text-[10px] font-normal text-fg-muted">
                                      coming soon
                                    </span>
                                  )}
                                </span>
                                <span className="block truncate text-[11px] font-light text-fg-subtle/80">
                                  {item.description}
                                </span>
                              </span>
                            </>
                          );

                          if (item.comingSoon) {
                            return (
                              <div
                                key={item.label}
                                className="flex cursor-default items-center gap-3 rounded-2xl px-3 py-2.5 opacity-60"
                              >
                                {rowContent}
                              </div>
                            );
                          }

                          if (item.external && item.href) {
                            return (
                              <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => playSound("click")}
                                className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-subtle/70"
                              >
                                {rowContent}
                              </a>
                            );
                          }

                          return (
                            <Link
                              key={item.label}
                              href={item.href ?? "/"}
                              onClick={() => {
                                playSound("click");
                                setMenuOpen(false);
                              }}
                              className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-subtle/70"
                            >
                              {rowContent}
                            </Link>
                          );
                        })}
                      </div>

                      {activeNav === "harbour" ? (
                        <div className="flex flex-col justify-center gap-3 p-2">
                          <CommandTabs
                            className="max-w-none"
                            items={[
                              {
                                value: "terminal",
                                label: "Terminal",
                                icon: (
                                  <Terminal className="size-3.5 text-fg-muted" />
                                ),
                                command: "cyan create backend",
                              },
                            ]}
                          />
                          <div className="flex flex-col gap-1.5 rounded-xl bg-surface px-4 py-3 font-mono text-xs text-fg-muted">
                            <div className="flex items-center gap-2 text-emerald-400">
                              <span>✓</span>
                              <span>backend created</span>
                            </div>
                            <div className="flex items-center gap-2 text-emerald-400">
                              <span>✓</span>
                              <span>postgresql setuped</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col justify-center gap-3 p-2">
                          <CommandTabs
                            className="max-w-none"
                            items={[
                              {
                                value: "npm",
                                label: "npm",
                                icon: (
                                  <Terminal className="size-3.5 text-fg-muted" />
                                ),
                                command: "npm install @cyanstudios/sdk",
                              },
                              {
                                value: "pnpm",
                                label: "pnpm",
                                icon: (
                                  <Terminal className="size-3.5 text-fg-muted" />
                                ),
                                command: "pnpm add @cyanstudios/sdk",
                              },
                              {
                                value: "bun",
                                label: "bun",
                                icon: (
                                  <Terminal className="size-3.5 text-fg-muted" />
                                ),
                                command: "bun add @cyanstudios/sdk",
                              },
                            ]}
                          />
                          <div className="flex flex-col gap-1.5 rounded-xl bg-surface px-4 py-3 font-mono text-xs text-fg-muted">
                            <div className="flex items-center gap-2 text-emerald-400">
                              <span>✓</span>
                              <span>@cyanstudios/sdk installed</span>
                            </div>
                            <div className="flex items-center gap-2 text-emerald-400">
                              <span>✓</span>
                              <span>
                                zero runtime dependencies · ESM &amp; CJS
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-[1fr_1fr_300px]">
                      {/* Column 1: Core Navigation */}
                      <div className="flex flex-col gap-1">
                        <div className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-fg-subtle">
                          Navigation
                        </div>
                        {UI_LIBRARY_NAV_COL.map((item) => {
                          const Icon = item.icon;
                          const inner = (
                            <>
                              <GlassButton
                                asChild
                                material="clear"
                                tint={1}
                                backdrop="[data-glass-backdrop]"
                                size="sm"
                                interaction="follow"
                                shadow={0}
                                refraction={0.35}
                                className="!h-9 !w-9 !min-w-9 !rounded-xl !px-0 shrink-0 !text-fg"
                              >
                                <span>
                                  <Icon className="size-4" />
                                </span>
                              </GlassButton>
                              <span className="text-sm font-medium text-fg">
                                {item.label}
                              </span>
                            </>
                          );

                          if ("external" in item && item.external) {
                            return (
                              <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() => playSound("click")}
                                className="flex items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors hover:bg-subtle/70"
                              >
                                {inner}
                              </a>
                            );
                          }

                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => {
                                playSound("click");
                                setMenuOpen(false);
                              }}
                              className="flex items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors hover:bg-subtle/70"
                            >
                              {inner}
                            </Link>
                          );
                        })}
                      </div>

                      {/* Column 2: Categories */}
                      <div className="flex flex-col gap-1">
                        <div className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-fg-subtle">
                          Categories
                        </div>
                        {UI_LIBRARY_CAT_COL.map((item) => {
                          const Icon = item.icon;
                          const inner = (
                            <>
                              <GlassButton
                                asChild
                                material="clear"
                                tint={1}
                                backdrop="[data-glass-backdrop]"
                                size="sm"
                                interaction="follow"
                                shadow={0}
                                refraction={0.35}
                                className="!h-9 !w-9 !min-w-9 !rounded-xl !px-0 shrink-0 !text-fg"
                              >
                                <span>
                                  <Icon className="size-4" />
                                </span>
                              </GlassButton>
                              <span className="flex items-center gap-2 text-sm font-medium text-fg">
                                {item.label}
                                {"comingSoon" in item && item.comingSoon && (
                                  <span className="rounded-full border border-border bg-subtle px-2 py-0.5 text-[10px] font-normal text-fg-muted">
                                    Soon
                                  </span>
                                )}
                              </span>
                            </>
                          );

                          if (
                            !("href" in item) ||
                            ("comingSoon" in item && item.comingSoon)
                          ) {
                            return (
                              <div
                                key={item.label}
                                className="flex cursor-default items-center gap-3 rounded-2xl px-2.5 py-2 opacity-60"
                              >
                                {inner}
                              </div>
                            );
                          }

                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => {
                                playSound("click");
                                setMenuOpen(false);
                              }}
                              className="flex items-center gap-3 rounded-2xl px-2.5 py-2 transition-colors hover:bg-subtle/70"
                            >
                              {inner}
                            </Link>
                          );
                        })}
                      </div>

                      {/* Column 3: Story-like What's New Cards */}
                      <StoryCards
                        heading="What's New"
                        items={storyItems}
                        duration={4000}
                        autoPlay={menuOpen && activeNav === "ui-library"}
                        onSelect={(item) => {
                          playSound("select");
                          setMenuOpen(false);
                          if (item.href) router.push(item.href);
                        }}
                        className="p-1"
                      />
                    </div>
                  )}
                </Transition>
              </div>
            </div>
          </div>
        </Transition>
      </header>
    </>
  );
}
