"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCode2,
  Layers,
  Share2,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { CommandTabs } from "@/components/blocks/command-tabs";
import { FluidButton } from "@/components/blocks/glass-button";
import { LikeButton } from "@/components/effect/like-button";
import { useTheme } from "@/components/providers/theme";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { DepthCarousel } from "@/components/ui/depth-carousel/DepthCarousel";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { EXPLORE_KITS, getExploreKit, LIKED_KITS_KEY } from "@/site/explore/kits";

export default function ExploreKitDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "liquid-glass";
  const kit = getExploreKit(slug);
  const { theme } = useTheme();

  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LIKED_KITS_KEY);
      if (!raw) return;
      const list = JSON.parse(raw) as unknown;
      if (Array.isArray(list)) {
        setLiked(list.includes(slug));
      }
    } catch {
      // Ignore storage errors
    }
  }, [slug]);

  function handleToggleLike(next: boolean) {
    setLiked(next);
    try {
      const raw = window.localStorage.getItem(LIKED_KITS_KEY);
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      const set = new Set<string>(
        Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [],
      );
      if (next) set.add(slug);
      else set.delete(slug);
      window.localStorage.setItem(LIKED_KITS_KEY, JSON.stringify([...set]));
    } catch {
      // Ignore storage errors
    }
  }

  if (!kit) {
    return (
      <div
        data-theme={theme}
        className={cn(
          "relative -mt-20 min-h-screen px-6 pb-28 pt-36 transition-colors duration-300",
          theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
        )}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-6">
          <Breadcrumb
            items={[
              { label: "Home", href: "/ui" },
              { label: "UI Library", href: "/ui/components" },
              { label: "Application UI", href: "/ui/explore" },
              { label: slug },
            ]}
          />
          <Text variant="h1" className="text-2xl font-semibold text-fg">
            Application UI kit not found
          </Text>
          <FluidButton asChild material="clear" size="md">
            <Link href="/ui/explore" className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Application UI</span>
            </Link>
          </FluidButton>
        </div>
      </div>
    );
  }

  const currentIdx = EXPLORE_KITS.findIndex((k) => k.slug === kit.slug);
  const prevKit = EXPLORE_KITS[(currentIdx - 1 + EXPLORE_KITS.length) % EXPLORE_KITS.length];
  const nextKit = EXPLORE_KITS[(currentIdx + 1) % EXPLORE_KITS.length];
  const relatedKits = EXPLORE_KITS.filter((k) => k.slug !== kit.slug);

  const copyCli = async () => {
    try {
      await navigator.clipboard.writeText(kit.cliCommand);
      playSound("click");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard errors
    }
  };

  const sharePage = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      playSound("tick", { volume: 0.35 });
      setShared(true);
      window.setTimeout(() => setShared(false), 1600);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen px-6 pb-28 pt-32 transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        {/* Top Breadcrumb */}
        <Breadcrumb
          maxItems={4}
          items={[
            { label: "Home", href: "/ui" },
            { label: "UI Library", href: "/ui/components" },
            { label: "Application UI", href: "/ui/explore" },
            { label: kit.title },
          ]}
        />

        {/* Hero Summary Card */}
        <section className="rounded-3xl border border-border bg-surface/80 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-fg-muted">
                <span className="inline-flex items-center gap-1 font-medium text-fg">
                  <Sparkles className="h-3.5 w-3.5 text-sky-500" />
                  {kit.badge}
                </span>
                <span>·</span>
                <span>{kit.category}</span>
              </div>
              <Text variant="h1" className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                {kit.title}
              </Text>
              <Text variant="para" className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">
                {kit.subtitle}
              </Text>
            </div>
            <LikeButton
              liked={liked}
              onLikedChange={handleToggleLike}
              aria-label={`Save ${kit.title} to wishlist`}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <div className="flex items-center gap-2.5 text-xs text-fg-muted">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-subtle font-semibold text-fg">
                C
              </span>
              <span className="font-medium text-fg">Cyan Studios</span>
              <span>·</span>
              <span>Open Source Kit</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <FluidButton
                type="button"
                material="tinted"
                color="#0ea5e9"
                size="sm"
                onClick={copyCli}
              >
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied CLI" : "Copy CLI Command"}</span>
                </span>
              </FluidButton>
              <FluidButton asChild material="clear" size="sm">
                <Link
                  href="/ui/components"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Components</span>
                </Link>
              </FluidButton>
            </div>
          </div>
        </section>

        {/* Full-Width Showcase Depth Carousel */}
        <section>
          <DepthCarousel variant="showcase" items={kit.slides} />
        </section>

        {/* 2-Column Main Body: Left Scrolls, Right Sticky Inside Container */}
        <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
          {/* Left Column (Longer, scrolls naturally) */}
          <div className="flex flex-col gap-6">
            {/* Value Props + CLI */}
            <div className="rounded-3xl border border-border bg-surface/80 p-6">
              <div className="flex flex-col divide-y divide-border">
                <div className="flex items-center gap-3.5 pb-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-subtle text-fg">
                    <Zap className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-fg">Instant CLI install</div>
                    <div className="text-xs text-fg-muted">
                      Copy all components and motion helpers with one command
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 py-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-subtle text-fg">
                    <FileCode2 className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-fg">Full TypeScript source</div>
                    <div className="text-xs text-fg-muted">
                      Zero black-box dependencies—edit every token and variant locally
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-subtle text-fg">
                    <Download className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-fg">Light &amp; Dark ready</div>
                    <div className="text-xs text-fg-muted">
                      Built on Cyan CSS tokens with reduced-motion support
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-border pt-5">
                <CommandTabs
                  className="max-w-none"
                  items={[
                    {
                      value: "cli",
                      label: "Cyan CLI",
                      icon: <Terminal className="size-3.5 text-fg-muted" />,
                      command: kit.cliCommand,
                    },
                    {
                      value: "npx",
                      label: "npx",
                      icon: <Terminal className="size-3.5 text-fg-muted" />,
                      command: `npx cyanstudios@latest ${kit.cliCommand.replace(/^cyan\s+/, "")}`,
                    },
                  ]}
                />
              </div>
            </div>

            {/* Overview, Highlights & Live Preview */}
            <div className="rounded-3xl border border-border bg-surface/80 p-6 sm:p-7">
              <Text variant="h2" className="text-xl font-semibold text-fg">
                Overview
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                {kit.title} brings together {kit.componentsCount} composable Cyan UI primitives
                designed to drop straight into Next.js App Router and React projects. Every
                surface uses Cyan&apos;s semantic tokens, wavy spring physics, and optional tactile
                sound feedback so interactions feel cohesive from the first click.
              </Text>

              <Text variant="h3" className="mt-7 text-base font-semibold text-fg">
                Highlights
              </Text>
              <ul className="mt-3 space-y-2.5 text-sm text-fg-muted">
                {kit.highlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fg" />
                    <span>
                      <strong className="font-medium text-fg">{item.title}:</strong>{" "}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>

              <Text variant="h3" className="mt-7 text-base font-semibold text-fg">
                Interactive Preview
              </Text>
              <div className="mt-3 flex min-h-[220px] items-center justify-center rounded-2xl border border-border bg-canvas/80 p-6">
                {kit.slides[0]?.content}
              </div>
            </div>

            {/* What's Included */}
            <div className="rounded-3xl border border-border bg-surface/80 p-6 sm:p-7">
              <Text variant="h2" className="text-xl font-semibold text-fg">
                What&apos;s included
              </Text>
              <div className="mt-4 grid grid-cols-1 gap-3 text-xs text-fg-muted sm:grid-cols-2">
                {[
                  "Full React + TypeScript source code",
                  "Wavy spring & reduced-motion helpers",
                  "Light & dark semantic theme tokens",
                  "Interactive demo & prop documentation",
                ].map((entry) => (
                  <div key={entry} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-fg-subtle" />
                    <span>{entry}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="rounded-3xl border border-border bg-surface/80 p-6 sm:p-7">
              <Text variant="h2" className="text-xl font-semibold text-fg">
                Frequently asked questions
              </Text>
              <div className="mt-4">
                <Accordion type="single" defaultValue={kit.faqs[0]?.id}>
                  {kit.faqs.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>
                        <p className="text-sm leading-relaxed text-fg-muted">{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <div>
                  <div className="text-sm font-medium text-fg">Still have questions?</div>
                  <div className="text-xs text-fg-muted">
                    Check the component docs or explore CLI commands.
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <FluidButton asChild material="clear" size="sm">
                    <Link href="/ui/docs">UI Docs</Link>
                  </FluidButton>
                  <FluidButton asChild material="clear" size="sm">
                    <Link href="/docs">CLI Docs</Link>
                  </FluidButton>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Shorter, sticky inside the 2-column grid so they scroll out together) */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
            {/* Author Card */}
            <div className="rounded-3xl border border-border bg-surface/80 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-subtle text-sm font-semibold text-fg">
                  C
                </span>
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-fg">
                    <span>Cyan Studios</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-500" />
                  </div>
                  <div className="text-xs text-fg-muted">Design System · Open Source</div>
                </div>
              </div>
            </div>

            {/* Specs Card */}
            <div className="rounded-3xl border border-border bg-surface/80 p-5">
              <h3 className="text-sm font-semibold text-fg">Specs</h3>
              <dl className="mt-3 divide-y divide-border text-xs">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-fg-muted">Category</dt>
                  <dd className="font-medium text-fg">{kit.category}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-fg-muted">Components</dt>
                  <dd className="font-medium text-fg">{kit.componentsCount} primitives</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-fg-muted">Format</dt>
                  <dd className="font-medium text-fg">React + TypeScript</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-fg-muted">Styling</dt>
                  <dd className="font-medium text-fg">Tailwind + CSS Tokens</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-fg-muted">Updated</dt>
                  <dd className="font-medium text-fg">{kit.updatedAt}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={sharePage}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-canvas/70 py-2 text-xs font-medium text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
              >
                {shared ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                <span>{shared ? "Link copied" : "Share this kit"}</span>
              </button>
            </div>

            {/* License Card */}
            <div className="rounded-3xl border border-border bg-surface/80 p-5">
              <h3 className="text-sm font-semibold text-fg">License</h3>
              <p className="mt-1 text-xs font-medium text-fg-muted">
                MIT Open Source License
              </p>
              <ul className="mt-3 space-y-2 text-xs text-fg-muted">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Use in personal &amp; commercial apps</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Modify and adapt source freely</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  <span>No attribution required</span>
                </li>
              </ul>
            </div>

            {/* Tags Card */}
            <div className="rounded-3xl border border-border bg-surface/80 p-5">
              <h3 className="text-sm font-semibold text-fg">Tags</h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["Application UI", "React 19", "TypeScript", "Liquid Glass", "Motion"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-canvas/80 px-2.5 py-1 text-[11px] text-fg-muted"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>

            {/* Related Compact Card */}
            <div className="rounded-3xl border border-border bg-surface/80 p-5">
              <h3 className="text-sm font-semibold text-fg">More Kits</h3>
              <div className="mt-3 flex flex-col gap-2.5">
                {relatedKits.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/ui/explore/${item.slug}`}
                    className="flex items-center justify-between rounded-xl border border-border bg-canvas/60 px-3 py-2.5 transition-colors hover:bg-subtle/70"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-fg">{item.title}</div>
                      <div className="text-[11px] text-fg-muted">
                        {item.componentsCount} components
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-fg-muted" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* Bottom Full-Width Related Kits Grid (Appears after both columns scroll out together) */}
        <section className="flex flex-col gap-5 border-t border-border pt-10">
          <Text variant="h2" className="text-xl font-semibold text-fg">
            Related Application UI
          </Text>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedKits.map((item) => (
              <Link
                key={item.slug}
                href={`/ui/explore/${item.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-surface/80 p-4 transition-colors hover:border-border-strong"
              >
                <div className="flex min-h-[150px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-canvas/80 p-4">
                  {item.slides[0]?.content}
                </div>
                <div className="mt-4">
                  <div className="text-sm font-semibold text-fg group-hover:underline">
                    {item.title}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-fg-muted">
                    <span>Cyan Studios</span>
                    <span>·</span>
                    <span>{item.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border pt-6 text-xs text-fg-muted">
            <Link
              href={`/ui/explore/${prevKit.slug}`}
              className="inline-flex items-center gap-1.5 hover:text-fg"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{prevKit.title}</span>
            </Link>
            <Link href="/ui/explore" className="font-medium text-fg hover:underline">
              All Application UI
            </Link>
            <Link
              href={`/ui/explore/${nextKit.slug}`}
              className="inline-flex items-center gap-1.5 hover:text-fg"
            >
              <span>{nextKit.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
