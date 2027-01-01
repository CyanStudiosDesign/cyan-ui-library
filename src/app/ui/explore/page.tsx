"use client";

import Link from "next/link";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import {
  FluidCard,
  FluidCardContent,
  FluidCardDescription,
  FluidCardHeader,
  FluidCardTitle,
} from "@/components/fluid/fluid-card";
import { useTheme } from "@/components/providers/theme";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { EXPLORE_KITS } from "@/site/explore/kits";

export default function ExploreApplicationUiPage() {
  const { theme } = useTheme();

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen px-6 pb-28 pt-32 transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/ui" },
            { label: "UI Library", href: "/ui/components" },
            { label: "Application UI" },
          ]}
        />

        <header className="flex flex-col items-start gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted">
            <Layers className="h-3.5 w-3.5" />
            Application UI
          </span>
          <Text variant="h1" className="text-3xl font-normal tracking-tight text-fg sm:text-5xl">
            Complete Application UI Kits
          </Text>
          <Text variant="lead" className="max-w-2xl text-sm font-light text-fg-muted sm:text-base">
            Production-ready multi-component flows—maps &amp; filters, AI chat workspaces, liquid
            glass systems, and telemetry dashboards.
          </Text>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPLORE_KITS.map((kit) => (
            <FluidCard key={kit.slug} variant="clear-crystal" className="max-w-none flex flex-col justify-between text-fg">
              <FluidCardHeader>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">
                    {kit.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-fg-muted">
                    <Sparkles className="h-3 w-3" />
                    {kit.badge}
                  </span>
                </div>
                <FluidCardTitle className="mt-3 text-xl text-fg">{kit.title}</FluidCardTitle>
                <FluidCardDescription className="text-sm text-fg-muted">
                  {kit.subtitle}
                </FluidCardDescription>
              </FluidCardHeader>
              <FluidCardContent className="flex flex-col gap-4">
                <div className="flex min-h-[140px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-canvas/80 p-4">
                  {kit.slides[0]?.content}
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-fg-muted">
                    {kit.componentsCount} components · {kit.updatedAt}
                  </span>
                  <FluidButton asChild material="tinted" color="#0ea5e9" size="sm">
                    <Link
                      href={`/ui/explore/${kit.slug}`}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Explore Kit</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </FluidButton>
                </div>
              </FluidCardContent>
            </FluidCard>
          ))}
        </section>
      </div>
    </div>
  );
}
