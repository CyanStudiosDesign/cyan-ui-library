"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Boxes, Layers, X } from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import { useTheme } from "@/components/providers/theme";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { getComponentDoc } from "@/registry/components";
import { previewMap } from "@/registry/previews";
import { getExploreKit, LIKED_COMPONENTS_KEY, LIKED_KITS_KEY } from "@/site/explore/kits";

function readList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function WishlistPage() {
  const { theme } = useTheme();
  const [componentSlugs, setComponentSlugs] = useState<string[]>([]);
  const [kitSlugs, setKitSlugs] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setComponentSlugs(readList(LIKED_COMPONENTS_KEY));
    setKitSlugs(readList(LIKED_KITS_KEY));
    setLoaded(true);
  }, []);

  const removeComponent = (slug: string) => {
    playSound("tick", { volume: 0.35 });
    const next = componentSlugs.filter((s) => s !== slug);
    setComponentSlugs(next);
    try {
      window.localStorage.setItem(LIKED_COMPONENTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const removeKit = (slug: string) => {
    playSound("tick", { volume: 0.35 });
    const next = kitSlugs.filter((s) => s !== slug);
    setKitSlugs(next);
    try {
      window.localStorage.setItem(LIKED_KITS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const components = componentSlugs
    .map((slug) => getComponentDoc(slug))
    .filter((doc): doc is NonNullable<typeof doc> => Boolean(doc));

  const kits = kitSlugs
    .map((slug) => getExploreKit(slug))
    .filter((kit): kit is NonNullable<typeof kit> => Boolean(kit));

  const isEmpty = loaded && components.length === 0 && kits.length === 0;

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen px-6 pb-28 pt-32 transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/ui" },
            { label: "UI Library", href: "/ui/components" },
            { label: "Wishlist" },
          ]}
        />

        <Text variant="h1" className="text-3xl font-normal tracking-tight text-fg sm:text-4xl">
          Wishlist
        </Text>

        {isEmpty && (
          <div className="flex flex-col items-start gap-5 rounded-[20px] border border-border bg-surface/50 p-8">
            <Text variant="muted" className="text-sm text-fg-muted">
              No saved items yet.
            </Text>
            <div className="flex flex-wrap gap-3">
              <FluidButton
                asChild
                material="tinted"
                color="#0ea5e9"
                size="md"
                icon={<Boxes className="h-4 w-4" />}
                onClick={() => playSound("click")}
                className="!text-white"
              >
                <Link href="/ui/components">Components</Link>
              </FluidButton>
              <FluidButton
                asChild
                material="clear"
                size="md"
                icon={<Layers className="h-4 w-4" />}
                onClick={() => playSound("click")}
                className="!text-fg"
              >
                <Link href="/ui/kit">Application Kit</Link>
              </FluidButton>
            </div>
          </div>
        )}

        {(kits.length > 0 || components.length > 0) && (
          <div className="grid grid-cols-1 gap-[4px] rounded-[20px] bg-border/60 p-[4px] md:grid-cols-3 md:grid-flow-dense md:auto-rows-[380px]">
            {kits.map((kit) => (
              <div
                key={`kit-${kit.slug}`}
                className="relative flex h-[380px] flex-col justify-between overflow-visible rounded-2xl bg-canvas p-5 transition-colors duration-200 hover:z-20 focus-within:z-20 has-[a:hover]:bg-surface"
              >
                <button
                  type="button"
                  onClick={() => removeKit(kit.slug)}
                  aria-label={`Remove ${kit.title} from wishlist`}
                  className="absolute right-7 top-7 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-canvas/80 text-fg-muted backdrop-blur-sm transition-colors hover:bg-subtle hover:text-fg"
                >
                  <X className="h-3.5 w-3.5" />
                </button>

                <div className="relative mb-4 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-surface/60 p-4">
                  {kit.slides[0]?.content}
                </div>

                <Link
                  href={`/ui/explore/${kit.slug}`}
                  className="group flex items-end justify-between gap-4 pt-2"
                >
                  <div className="min-w-0">
                    <Text variant="h3" className="truncate text-sm font-normal text-fg">
                      {kit.title}
                    </Text>
                    <Text
                      variant="muted"
                      className="mt-0.5 line-clamp-1 text-sm font-light text-fg-subtle"
                    >
                      {kit.category}
                    </Text>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                </Link>
              </div>
            ))}

            {components.map((doc) => {
              const firstPreviewKey = doc.examples[0]?.previewKey;
              const Preview = firstPreviewKey ? previewMap[firstPreviewKey] : undefined;

              return (
                <div
                  key={`comp-${doc.slug}`}
                  className="relative flex h-[380px] flex-col justify-between overflow-visible rounded-2xl bg-canvas p-5 transition-colors duration-200 hover:z-20 focus-within:z-20 has-[a:hover]:bg-surface"
                >
                  <button
                    type="button"
                    onClick={() => removeComponent(doc.slug)}
                    aria-label={`Remove ${doc.title} from wishlist`}
                    className="absolute right-7 top-7 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-canvas/80 text-fg-muted backdrop-blur-sm transition-colors hover:bg-subtle hover:text-fg"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>

                  <div className="relative mb-4 flex min-h-0 flex-1 items-center justify-center overflow-visible rounded-xl bg-surface/60 p-4">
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
                      <span className="text-xs text-fg-subtle">{doc.title}</span>
                    )}
                  </div>

                  <Link
                    href={`/ui/components/${doc.slug}`}
                    className="group flex items-end justify-between gap-4 pt-2"
                  >
                    <div className="min-w-0">
                      <Text variant="h3" className="truncate text-sm font-normal text-fg">
                        {doc.title}
                      </Text>
                      <Text
                        variant="muted"
                        className="mt-0.5 line-clamp-1 text-sm font-light text-fg-subtle"
                      >
                        {doc.description}
                      </Text>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
