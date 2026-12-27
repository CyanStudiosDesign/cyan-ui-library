"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Boxes, Layers, LayoutTemplate, MessageCircle } from "lucide-react";
import { useTheme } from "@/components/providers/theme";
import { CountUp } from "@/components/text/count-up";
import { RotatingText } from "@/components/text/rotating-text";
import { FluidMenu } from "@/components/ui/fluid-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { ChatterInboxScreen } from "@/site/explore/chatter";

const SORT_TABS = [
  { id: "latest", label: "Latest" },
  { id: "popular", label: "Most popular" },
] as const;

interface KitShowcaseCard {
  slug: string;
  title: string;
  subtitle: string;
  badge: "Updated" | "New";
  href: string;
  icon: React.ReactNode;
  screen: React.ReactNode;
}

const KIT_CARDS: KitShowcaseCard[] = [
  {
    slug: "chatter",
    title: "Chatter",
    subtitle: "Messaging, voice notes & reactions",
    badge: "New",
    href: "/ui/kit/chatter",
    icon: <MessageCircle className="h-5 w-5" />,
    screen: <ChatterInboxScreen className="rounded-none border-0" />,
  },
];

export default function UiKitPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsCompactViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen overflow-x-clip transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      {/* Responsive FluidMenu */}
      <div
        className={cn(
          "pointer-events-none overflow-visible",
          isCompactViewport
            ? "fixed bottom-2 right-2 z-50 h-[340px] w-[340px]"
            : "absolute left-4 top-24 z-50 h-[460px] w-[460px]",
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
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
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
              onClick: () => router.push("/ui/components"),
            },
            {
              label: "App UI",
              icon: <Layers className="h-5 w-5" />,
              color: "#8b5cf6",
              onClick: () => router.push("/ui/kit"),
            },
            {
              label: "Templates",
              icon: <LayoutTemplate className="h-5 w-5" />,
              color: "#ec4899",
              onClick: () => router.push("/ui/components?section=templates"),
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
          <span>Explore</span>
          {KIT_CARDS.length > 3 && (
            <span className="tabular-nums">
              <CountUp start={0} end={KIT_CARDS.length} duration={0.65} />+
            </span>
          )}
          <RotatingText
            text={["Application Kit"]}
            loop={false}
            rotationDuration={0.35}
            staggerDelay={0.025}
          />
        </Text>
        <Text
          variant="lead"
          className="mt-4 max-w-xl text-balance text-sm font-light leading-relaxed text-fg-muted sm:text-base"
        >
          Complete interface flows, mobile screens, and production-ready kits.
        </Text>
      </section>

      {/* Tabs & Kit Showcase Grid */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        <Tabs defaultValue="latest" className="w-full">
          <TabsList>
            {SORT_TABS.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {SORT_TABS.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
              className="border-0 bg-transparent p-0 pt-6 shadow-none"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {KIT_CARDS.map((card) => (
                  <Link
                    key={card.slug}
                    href={card.href}
                    onClick={() => playSound("select")}
                    className="group flex flex-col gap-3"
                  >
                    <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-surface px-4 py-8">
                      <span className="absolute left-4 top-4 rounded-md bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">
                        {card.badge}
                      </span>

                      {/* Theme-Sensitive 19.5:9 iPhone-width Screen */}
                      <div className="mx-auto flex aspect-[9/19.5] w-full max-w-[330px] flex-col overflow-hidden rounded-[32px] bg-canvas text-fg shadow-[0_12px_32px_rgba(0,0,0,0.22)]">
                        <div className="min-h-0 flex-1 overflow-hidden">
                          {card.screen}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 px-1">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-fg shadow-xs">
                        {card.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-fg group-hover:underline">
                          {card.title}
                        </div>
                        <div className="truncate text-xs text-fg-muted">
                          {card.subtitle}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}
