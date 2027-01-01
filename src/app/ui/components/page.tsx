"use client";

import { useRouter } from "next/navigation";
import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type MouseEvent,
} from "react";
import { flushSync } from "react-dom";
import { ArrowRight, Boxes, Layers, LayoutTemplate } from "lucide-react";
import { useTheme } from "@/components/providers/theme";
import { CountUp } from "@/components/text/count-up";
import { RotatingText } from "@/components/text/rotating-text";
import { FluidMenu } from "@/components/ui/fluid-menu";
import {
  ChatBubble,
  ChatComposer,
  ChatList,
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageText,
  ChatterInboxScreen,
  ChatterSplashScreen,
  ChatterThreadScreen,
  ChatVoiceBubble,
} from "@/site/explore/chatter";
import { Search } from "@/components/ui/search";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/typography";
import { WavyChips } from "@/components/ui/wavy-chips";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import {
  completeViewTransition,
  consumeComponentsScrollState,
  navigateWithViewTransition,
  saveComponentsScrollState,
} from "@/lib/view-transition";
import {
  componentCategories,
  getComponentCategory,
  type ComponentCategory,
} from "@/registry/categories";
import { componentDocs } from "@/registry/components";
import { previewMap } from "@/registry/previews";
import type { ComponentGridSpan } from "@/registry/types";

const GRID_SPAN_CLASSES: Record<ComponentGridSpan, string> = {
  "1x1": "",
  "1x2": "md:col-span-2",
  "1x3": "md:col-span-3",
  "2x1": "md:row-span-2",
  "2x2": "md:col-span-2 md:row-span-2",
};

const PRIORITY_ORDER = [
  "glass-button",
  "picker",
  "command-tabs",
  "slider",
  "wavy-navbar",
  "switch",
  "checkbox",
  "branched-menu",
  "accordion",
] as const;

const PRIORITY_INDEX = new Map<string, number>(
  PRIORITY_ORDER.map((slug, index) => [slug, index])
);

const CATEGORY_TABS: { id: "all" | ComponentCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "blocks", label: "Blocks" },
  { id: "fluid", label: "Fluid" },
  { id: "inputs", label: "Inputs" },
  { id: "navigation", label: "Navigation" },
  { id: "display", label: "Display" },
  { id: "feedback", label: "Feedback" },
  { id: "layout", label: "Layout" },
  { id: "text", label: "Text" },
  { id: "animate", label: "Animate" },
  { id: "charts", label: "Charts" },
];

type SectionMode = "components" | "app-ui" | "templates";

interface DummyGridItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  href?: string;
  preview?: React.ReactNode;
}

const APP_UI_TABS = [
  { id: "chatter", label: "Chatter" },
  { id: "dashboards", label: "Dashboards" },
  { id: "ai-chat", label: "AI & Chat" },
  { id: "maps", label: "Maps & Filters" },
  { id: "commerce", label: "Commerce" },
  { id: "settings", label: "Settings" },
] as const;

const APP_UI_ITEMS: DummyGridItem[] = [
  {
    slug: "chatter-message",
    title: "Message & Reactions",
    description: "Text & voice bubbles with animated hold-to-react picker.",
    category: "chatter",
    href: "/ui/components/chat-message",
    preview: (
      <div className="flex w-full flex-col gap-3">
        <ChatMessage from="peer">
          <ChatMessageAvatar name="Alex" online />
          <ChatBubble from="peer" initialReactions={["❤️"]}>
            <ChatMessageText>
              Please provide more details about your request
            </ChatMessageText>
          </ChatBubble>
        </ChatMessage>
        <div className="flex justify-end">
          <ChatVoiceBubble duration="2:19" from="user" />
        </div>
      </div>
    ),
  },
  {
    slug: "chatter-composer",
    title: "Chat Composer",
    description:
      "Wavy expanding input with audio-to-send morph & Liquid Glass.",
    category: "chatter",
    href: "/ui/components/chat-composer",
    preview: (
      <ChatComposer placeholder="Ask Deckster" wavy className="w-full" />
    ),
  },
  {
    slug: "chatter-list-item",
    title: "Chat List",
    description:
      "Simple conversation row using Avatar, Typography, and timestamp.",
    category: "chatter",
    href: "/ui/kit/chatter",
    preview: (
      <div className="w-full space-y-1.5">
        <ChatList
          chat={{
            id: "c1",
            name: "Alex Smith",
            preview: "You sent a voice note · 11:34 am",
            time: "11:34 am",
            unread: true,
          }}
        />
        <ChatList
          chat={{
            id: "c2",
            name: "Maya Lin",
            preview: "I like it! Let's make in another style",
            time: "8:12 pm",
          }}
        />
      </div>
    ),
  },
  {
    slug: "liquid-glass",
    title: "Liquid Glass Kit",
    description: "Refractive glassmorphic surfaces and floating controls.",
    category: "dashboards",
    href: "/ui/explore/liquid-glass",
  },
  {
    slug: "maps-and-filter",
    title: "Maps & Filter",
    description: "Split-view location explorer with multi-facet filter chips.",
    category: "maps",
    href: "/ui/explore/maps-and-filter",
  },
  {
    slug: "ai-chat-kit",
    title: "AI Chat Kit",
    description: "Streaming prompt composer, thread history, and citations.",
    category: "ai-chat",
    href: "/ui/explore/ai-chat-kit",
  },
  {
    slug: "analytics-workspace",
    title: "Analytics Workspace",
    description: "Executive telemetry dashboard with radial rings & heatmaps.",
    category: "dashboards",
    href: "/ui/explore/analytics-workspace",
  },
  {
    slug: "billing-portal",
    title: "Billing & Invoices",
    description: "Plan switcher, usage meters, and invoice table.",
    category: "commerce",
  },
  {
    slug: "team-settings",
    title: "Team & Permissions",
    description: "Role matrix, member invites, and audit log.",
    category: "settings",
  },
];

const TEMPLATE_TABS = [
  { id: "all", label: "All" },
  { id: "saas", label: "SaaS" },
  { id: "portfolio", label: "Portfolio" },
  { id: "agency", label: "Agency" },
  { id: "docs", label: "Docs" },
] as const;

const TEMPLATE_ITEMS: DummyGridItem[] = [
  {
    slug: "saas-launch",
    title: "SaaS Launchpad",
    description: "Hero, bento features, pricing toggle, and FAQ.",
    category: "saas",
  },
  {
    slug: "studio-portfolio",
    title: "Studio Portfolio",
    description: "Editorial case studies with shared transitions.",
    category: "portfolio",
  },
  {
    slug: "agency-showcase",
    title: "Agency Showcase",
    description: "Full-bleed work grid, team deck, and contact drawer.",
    category: "agency",
  },
  {
    slug: "developer-docs",
    title: "Developer Docs",
    description: "Sticky sidebar, command tabs, and search palette.",
    category: "docs",
  },
];

export default function UiComponentsPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [transitionSlug, setTransitionSlug] = useState<string | null>(null);
  const [sectionMode, setSectionMode] = useState<SectionMode>("components");
  const [prevCount, setPrevCount] = useState<number>(componentDocs.length);
  const [category, setCategory] = useState<"all" | ComponentCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [subTab, setSubTab] = useState<string>("chatter");
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const getCountForMode = (mode: SectionMode) =>
    mode === "app-ui" ? 20 : mode === "templates" ? 4 : componentDocs.length;

  useLayoutEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sec = params.get("section");
    if (sec === "app-ui" || sec === "templates" || sec === "components") {
      setSectionMode(sec);
    }
    const param = params.get("category");
    if (param && CATEGORY_TABS.some((t) => t.id === param)) {
      setCategory(param as "all" | ComponentCategory);
    }

    const { scrollY, slug } = consumeComponentsScrollState();
    if (slug) {
      setTransitionSlug(slug);
    }
    if (scrollY !== null) {
      window.scrollTo({ top: scrollY, behavior: "instant" });
    }
    completeViewTransition();

    if (slug) {
      const timer = window.setTimeout(() => setTransitionSlug(null), 460);
      return () => window.clearTimeout(timer);
    }
  }, []);

  function handleSectionChange(next: SectionMode) {
    playSound("click");
    setPrevCount(getCountForMode(sectionMode));
    setSectionMode(next);
    setSubTab(next === "app-ui" ? "chatter" : "all");
    const url = new URL(window.location.href);
    if (next === "components") {
      url.searchParams.delete("section");
    } else {
      url.searchParams.set("section", next);
      url.searchParams.delete("category");
    }
    window.history.replaceState(null, "", url.toString());
  }

  function handleCategoryChange(next: string) {
    const nextCat = next as "all" | ComponentCategory;
    setCategory(nextCat);
    const url = new URL(window.location.href);
    if (nextCat === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", nextCat);
    }
    window.history.replaceState(null, "", url.toString());
  }

  function openComponent(
    event: MouseEvent<HTMLAnchorElement>,
    slug: string,
    href: string
  ) {
    event.preventDefault();
    playSound("select");
    saveComponentsScrollState(slug);
    flushSync(() => {
      setTransitionSlug(slug);
    });
    navigateWithViewTransition(router, href);
  }

  const visibleDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = componentDocs.filter((doc) => {
      if (doc.slug === "footer") return false;
      if (
        category !== "all" &&
        !(componentCategories[category] as readonly string[]).includes(doc.slug)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.slug.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        (getComponentCategory(doc.slug) ?? "").toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      const aRank = PRIORITY_INDEX.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const bRank = PRIORITY_INDEX.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      return aRank - bRank;
    });
  }, [category, searchQuery]);

  const visibleDummyItems = useMemo(() => {
    const list = sectionMode === "app-ui" ? APP_UI_ITEMS : TEMPLATE_ITEMS;
    if (subTab === "all") return list;
    return list.filter((item) => item.category === subTab);
  }, [sectionMode, subTab]);

  const targetCount = getCountForMode(sectionMode);
  const sectionWord =
    sectionMode === "app-ui"
      ? "Application UI"
      : sectionMode === "templates"
      ? "Templates"
      : "Components";

  const heroSubtitle =
    sectionMode === "app-ui"
      ? "Complete interface flows, split layouts, and production-ready kits."
      : sectionMode === "templates"
      ? "Full-page landing layouts and multi-section starter templates."
      : "Fluid motion, soft sound and tactile feedback in every component.";

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen overflow-x-clip transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white"
      )}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden"
      >
        <div className="absolute left-1/2 top-[38%] h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,116,244,0.16)_0%,rgba(56,189,248,0.05)_45%,transparent_72%)] blur-3xl" />
      </div>

      {/* Responsive FluidMenu */}
      <div
        className={cn(
          "pointer-events-none overflow-visible",
          isCompactViewport
            ? "fixed bottom-2 right-2 z-50 h-[340px] w-[340px]"
            : "absolute left-4 top-24 z-50 h-[460px] w-[460px]"
        )}
      >
        <FluidMenu
          corner={isCompactViewport ? "bottom-right" : "top-left"}
          direction={isCompactViewport ? "top-left" : "bottom-right"}
          backdrop
          alwaysShowLabels
          centerSize={56}
          centerColor={theme === "light" ? "#ffffff" : "#09090b"}
          blobSize={56}
          radius={124}
          angle={90}
          multiRings={false}
          blobCount={3}
          className="!h-full !w-full"
          triggerLabel="Open section menu"
          triggerIcon={
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="3"
                y1="7"
                x2="17"
                y2="7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <line
                x1="3"
                y1="13"
                x2="17"
                y2="13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          }
          options={[
            {
              label: "Components",
              icon: <Boxes className="h-5 w-5" />,
              color: "#3b82f6",
              onClick: () => handleSectionChange("components"),
            },
            {
              label: "App UI",
              icon: <Layers className="h-5 w-5" />,
              color: "#8b5cf6",
              onClick: () => {
                playSound("click");
                router.push("/ui/kit");
              },
            },
            {
              label: "Templates",
              icon: <LayoutTemplate className="h-5 w-5" />,
              color: "#ec4899",
              onClick: () => handleSectionChange("templates"),
            },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-6 pb-10 pt-36 text-center">
        <Text
          variant="h1"
          className="inline-flex flex-wrap items-baseline justify-center gap-x-3 text-3xl font-normal tracking-tight text-fg sm:text-5xl sm:leading-[1.12]"
        >
          {sectionMode === "templates" ? (
            "Templates coming soon."
          ) : (
            <>
              <span>Explore</span>
              <span className="tabular-nums">
                <CountUp
                  key={targetCount}
                  start={prevCount}
                  end={targetCount}
                  duration={0.65}
                />
                +
              </span>
              <RotatingText
                key={sectionWord}
                text={[sectionWord]}
                loop={false}
                rotationDuration={0.35}
                staggerDelay={0.025}
              />
            </>
          )}
        </Text>

        <Text
          variant="lead"
          className="mt-4 max-w-lg text-sm font-light leading-relaxed text-fg-muted sm:text-base"
        >
          {heroSubtitle}
        </Text>

        {/* Category Filter WavyChips + Search */}
        {sectionMode === "components" && (
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="flex justify-center">
              <WavyChips
                aria-label="Filter components by category"
                items={CATEGORY_TABS.map((tab) => ({
                  value: tab.id,
                  label: tab.label,
                }))}
                value={category}
                onValueChange={handleCategoryChange}
              />
            </div>
            <div className="flex justify-center">
              <Search
                value={searchQuery}
                onValueChange={setSearchQuery}
                placeholder="Search components..."
                ariaLabel="Search components"
              />
            </div>
          </div>
        )}
      </section>

      {/* Interactive Chatter Phone Screens Row when Chatter is open */}
      {sectionMode === "app-ui" && subTab === "chatter" && (
        <section className="relative z-10 mx-auto max-w-[1600px] px-6 pb-14">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                id: "splash",
                badge: "Highlight",
                screen: <ChatterSplashScreen />,
              },
              {
                id: "inbox",
                badge: "Inbox",
                screen: (
                  <ChatterInboxScreen className="rounded-none border-0" />
                ),
              },
              {
                id: "thread",
                badge: "Highlight",
                screen: (
                  <ChatterThreadScreen className="rounded-none border-0" />
                ),
              },
              {
                id: "encrypted",
                badge: "Highlight",
                screen: (
                  <ChatterThreadScreen
                    showIntro
                    className="rounded-none border-0"
                  />
                ),
              },
            ].map((phone) => (
              <div
                key={phone.id}
                className="group relative flex h-[520px] flex-col overflow-hidden rounded-[36px] border border-border bg-canvas shadow-[0_12px_36px_rgba(0,0,0,0.16)] transition-transform duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)] hover:-translate-y-1"
              >
                {/* iOS-style Status Bar */}
                <div className="flex shrink-0 items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold text-fg">
                  <span>9:41</span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-3 rounded-sm border border-fg/60" />
                  </div>
                </div>

                {/* Floating Top-Left Pill */}
                <span className="pointer-events-none absolute left-4 top-10 z-20 rounded-full bg-fg/15 px-2.5 py-0.5 text-[10px] font-medium text-fg backdrop-blur-md">
                  {phone.badge}
                </span>

                {/* Screen Content */}
                <div className="min-h-0 flex-1 overflow-hidden">
                  {phone.screen}
                </div>

                {/* Hover Save / Copy Actions */}
                <div className="pointer-events-none absolute inset-x-4 bottom-5 z-20 flex items-center gap-2 opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      router.push("/ui/kit/chatter");
                    }}
                    className="flex-1 rounded-full bg-surface/95 py-2 text-xs font-medium text-fg shadow-md backdrop-blur-md transition-transform active:scale-95 cursor-pointer"
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound("click");
                      navigator.clipboard?.writeText("cyan ui wavy-chips");
                    }}
                    className="flex-1 rounded-full bg-fg/85 py-2 text-xs font-medium text-canvas shadow-md backdrop-blur-md transition-transform active:scale-95 cursor-pointer"
                  >
                    Copy
                  </button>
                </div>

                {/* Home Indicator */}
                <div className="flex shrink-0 justify-center py-2">
                  <span className="h-1 w-24 rounded-full bg-fg/25" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dynamic Bento Grid */}
      <section className="relative z-10 mx-auto max-w-[1600px] px-6 pb-28">
        <div className="grid grid-cols-1 gap-[4px] rounded-[20px] bg-border/60 p-[4px] md:grid-cols-3 md:grid-flow-dense md:auto-rows-[380px]">
          {sectionMode !== "components"
            ? visibleDummyItems.map((item) => (
                <div
                  key={item.slug}
                  className="relative flex h-[380px] flex-col justify-between overflow-visible rounded-2xl bg-canvas p-5 transition-colors duration-200 hover:z-20 focus-within:z-20 has-[a:hover]:bg-surface"
                >
                  <div className="relative mb-4 flex min-h-0 flex-1 items-center justify-center rounded-xl bg-surface/60 p-4">
                    {item.preview ? (
                      item.preview
                    ) : (
                      <span className="text-xs text-fg-subtle">
                        {item.href ? item.title : "Coming soon"}
                      </span>
                    )}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        playSound("select");
                        router.push(item.href!);
                      }}
                      className="group flex items-end justify-between gap-4 pt-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Text
                            variant="h3"
                            className="truncate text-sm font-normal text-fg"
                          >
                            {item.title}
                          </Text>
                          <span className="rounded-full bg-subtle px-2 py-0.5 text-[10px] capitalize text-fg-muted">
                            {item.category}
                          </span>
                        </div>
                        <Text
                          variant="muted"
                          className="mt-0.5 line-clamp-1 text-sm font-light text-fg-subtle"
                        >
                          {item.description}
                        </Text>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                    </a>
                  ) : (
                    <div className="flex items-end justify-between gap-4 pt-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Text
                            variant="h3"
                            className="truncate text-sm font-normal text-fg"
                          >
                            {item.title}
                          </Text>
                          <span className="rounded-full bg-subtle px-2 py-0.5 text-[10px] capitalize text-fg-muted">
                            {item.category}
                          </span>
                        </div>
                        <Text
                          variant="muted"
                          className="mt-0.5 line-clamp-1 text-sm font-light text-fg-subtle"
                        >
                          {item.description}
                        </Text>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-fg-subtle" />
                    </div>
                  )}
                </div>
              ))
            : visibleDocs.length === 0 ? (
              <div className="col-span-full flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl bg-canvas p-8 text-center">
                <Text variant="h3" className="text-base font-medium text-fg">
                  No matching components
                </Text>
                <Text variant="muted" className="max-w-sm text-sm text-fg-subtle">
                  Try a different search term or clear your category filter.
                </Text>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    handleCategoryChange("all");
                  }}
                  className="mt-1 cursor-pointer rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-subtle"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              visibleDocs.map((doc) => {
                const firstPreviewKey = doc.examples[0]?.previewKey;
                const Preview = firstPreviewKey
                  ? previewMap[firstPreviewKey]
                  : undefined;
                const cat = getComponentCategory(doc.slug);
                const spanClass = GRID_SPAN_CLASSES[doc.gridSpan ?? "1x1"];

                return (
                  <div
                    key={doc.slug}
                    className={cn(
                      "relative flex h-[380px] flex-col justify-between overflow-visible rounded-2xl bg-canvas p-5 transition-colors duration-200 hover:z-20 focus-within:z-20 has-[a:hover]:bg-surface",
                      spanClass,
                      (doc.gridSpan === "2x1" || doc.gridSpan === "2x2") &&
                        "md:h-[764px]"
                    )}
                  >
                    <div
                      style={
                        transitionSlug === doc.slug
                          ? { viewTransitionName: "component-preview" }
                          : undefined
                      }
                      className="relative mb-4 flex min-h-0 flex-1 items-center justify-center overflow-visible rounded-xl bg-transparent p-4"
                    >
                      {Preview ? (
                        <div className="flex w-full items-center justify-center">
                          <Suspense
                            fallback={
                              <Skeleton className="h-full min-h-[160px] w-full rounded-xl" />
                            }
                          >
                            <Preview />
                          </Suspense>
                        </div>
                      ) : (
                        <span className="text-xs text-fg-subtle">
                          {doc.title}
                        </span>
                      )}
                    </div>

                    <a
                      href={`/ui/components/${doc.slug}`}
                      onClick={(e) =>
                        openComponent(e, doc.slug, `/ui/components/${doc.slug}`)
                      }
                      className="group flex items-end justify-between gap-4 pt-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Text
                            variant="h3"
                            className="truncate text-sm font-normal text-fg"
                          >
                            {doc.title}
                          </Text>
                          {cat && (
                            <span className="rounded-full bg-subtle px-2 py-0.5 text-[10px] capitalize text-fg-muted">
                              {cat}
                            </span>
                          )}
                        </div>
                        <Text
                          variant="muted"
                          className="mt-0.5 line-clamp-1 text-sm font-light text-fg-subtle"
                        >
                          {doc.description}
                        </Text>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                    </a>
                  </div>
                );
              }))}
        </div>
      </section>
    </div>
  );
}
