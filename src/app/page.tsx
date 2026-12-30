"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Server } from "lucide-react";
import { GradientASCII } from "@/components/backgrounds/gradient-ascii";
import { FluidButton } from "@/components/blocks/glass-button";
import { useTheme } from "@/components/providers/theme";
import { TextType } from "@/components/text/text-type";
import { ActionButton } from "@/components/ui/action-button";
import { playSound } from "@/lib/sound-engine";
import FoundationSection from "@/site/harbour/FoundationSection";
import { HarbourSymbol } from "@/site/harbour/HarbourLogo";
import FaqSection, { type FaqEntry } from "@/site/ui/FaqSection";

const HOME_FAQS: readonly FaqEntry[] = [
  {
    id: "what-is-cyan",
    question: "What is Cyan CLI?",
    answer:
      "Cyan CLI is a single command-line tool for scaffolding source-owned React UI components (`cyan ui`), self-hosted Harbour backends (`cyan create backend`), and typed client SDK integrations.",
  },
  {
    id: "harbour-vs-saas",
    question: "How is Harbour different from hosted BaaS platforms?",
    answer:
      "Harbour runs on your own machine or server with embedded or external PostgreSQL, local or S3-compatible storage, auth, and generated APIs — without handing your core data to a third-party platform.",
  },
  {
    id: "sdk-usage",
    question: "Do I have to use @cyanstudios/sdk with Harbour?",
    answer:
      "No, Harbour exposes standard REST and GraphQL endpoints, though `@cyanstudios/sdk` gives you full TypeScript autocomplete, automatic token refresh, and typed realtime subscriptions.",
  },
  {
    id: "own-code",
    question: "Do I own the UI component code?",
    answer:
      "Yes. `cyan ui` copies the component source and its local helpers straight into your codebase so you can customize anything without waiting on upstream package releases.",
  },
  {
    id: "ai-agents",
    question: "Can I use Cyan with AI coding tools?",
    answer:
      "Yes. Cyan scaffolds clean TypeScript and Tailwind source files directly in your repository, making them easy for any AI coding assistant to read and modify.",
  },
];

const HERO_PHRASES = [
  "starts from one command.",
  "comes with crafted components.",
  "runs on your server.",
];

export default function HomePage() {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <main className="relative -mt-20 min-h-screen bg-canvas  text-fg  ">
      {/* Minimal Hero Title with TextType + GradientASCII background */}
      <section className="relative mx-auto flex min-h-[62vh] w-full flex-col items-start justify-start overflow-hidden px-4 py-40 text-start sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 md:-mx-12"
        >
          <GradientASCII
            colors={["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"]}
            shape="horizon"
            characters=" =+xX0S8#@"
            cellSize={18}
            density={0.8}
            glyphOpacity={0.85}
            glow={0.2}
            depthOfField={0}
            flicker={0.2}
            softness={0.5}
            scale={1}
            flow={0.5}
            speed={1}
            gradientOpacity={0.9}
            grain={0.08}
            variation={0}
            mouseInteraction
            scrambleRadius={0.1}
            clickEffect="wave"
            intro
            lightMode={theme === "light"}
          />
        </div>
        <div className="md:px-12">
          <h1 className="relative z-10 text-xl font-medium tracking-tight text-fg sm:text-2xl lg:text-3xl lg:leading-[1.15]">
            <span className="block text-fg">Where your whole app</span>
            <span className="mt-1 block min-h-[1.2em] text-fg">
              <TextType
                text={HERO_PHRASES}
                typingSpeed={75}
                deletingSpeed={30}
                pauseDuration={2800}
                loop
              />
            </span>
          </h1>

          <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3">
            <FluidButton
              asChild
              material="tinted"
              color="#0ea5e9"
              size="lg"
              interaction="drag"
              icon={<ArrowRight className="size-4" />}
              iconPosition="end"
              className="!text-white"
              onClick={() => playSound("click")}
            >
              <Link href="/ui/components">Explore components</Link>
            </FluidButton>

            <FluidButton
              asChild
              material="tinted"
              color="#f43f5e"
              size="lg"
              interaction="drag"
              icon={<Server className="size-4" />}
              className="!text-white"
              onClick={() => playSound("click")}
            >
              <Link href="/harbour">Start backend</Link>
            </FluidButton>

            <ActionButton
              material="tinted"
              color="#09090b"
              size="lg"
              icon={<BookOpen className="size-4" />}
              pendingLabel="Opening"
              successLabel="Ready"
              className="!text-white"
              onAction={async () => {
                playSound("select");
                await new Promise((resolve) => setTimeout(resolve, 450));
                router.push("/docs");
              }}
            >
              Read Docs
            </ActionButton>
          </div>
        </div>
      </section>
      <section className="relative mx-4 sm:mx-8 md:mx-12">
        <div className="w-full overflow-hidden border-2 rounded-4xl border-zinc-800 bg-canvas">
          <img
            src="/Harbour.png"
            alt="Harbour dashboard preview"
            className="h-auto w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-canvas"
        />
      </section>

      {/* Ecosystem Logo Strip */}
      <section
        aria-label="Cyan Studios ecosystem"
        className="mx-auto my-16 w-full max-w-[1600px] px-4 sm:my-24 sm:px-20"
      >
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          Built by Cyan Studios
        </p>
        <div className="grid grid-cols-6 justify-items-center gap-x-2 gap-y-5 text-fg sm:gap-x-6 sm:gap-y-6 lg:flex lg:flex-nowrap lg:items-center lg:justify-between lg:gap-8">
          {/* Left-most: Cyan UI */}
          <Link
            href="/ui"
            onClick={() => playSound("click")}
            className="order-1 col-span-2 inline-flex items-center gap-1.5 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100 sm:gap-2.5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 100 72"
              className="h-3.5 w-auto shrink-0 sm:h-5"
              fill="currentColor"
            >
              <path d="M29.4 7.5C31.3 4.8 34.4 3.2 37.7 3.2H42.2C44.4 3.2 45.7 5.7 44.4 7.5L19.8 43.3C17.9 46 14.8 47.6 11.5 47.6H7C4.8 47.6 3.5 45.1 4.8 43.3L29.4 7.5Z" />
              <path d="M47.6 21.8C50.7 17.5 55.6 14.9 60.9 14.9H88.3C92.1 14.9 94.3 19.2 92.1 22.3L86.4 30.2C84.7 32.5 82 33.9 79.1 33.9H65.5C61.8 33.9 58.3 35.7 56.2 38.7L54.1 41.7C51.4 45.5 54.1 50.8 58.8 50.8H79.4C83.2 50.8 85.4 55.1 83.2 58.2L77.5 66.1C75.8 68.4 73.1 69.8 70.2 69.8H35.6C25.3 69.8 19.4 58 25.4 49.6L47.6 21.8Z" />
            </svg>
            <span className="text-[13px] font-normal tracking-tight sm:text-lg">
              Cyan UI
            </span>
          </Link>

          {/* Left on lg, right on <lg: Cyan CLI */}
          <Link
            href="/docs"
            onClick={() => playSound("click")}
            className="order-3 col-span-2 inline-flex items-center gap-1.5 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100 sm:gap-2.5 lg:order-2"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="size-4 shrink-0 sm:size-6"
              fill="none"
            >
              <rect
                x="3.5"
                y="3.5"
                width="25"
                height="25"
                rx="6"
                stroke="currentColor"
                strokeWidth="1.9"
              />
              <path
                d="M10.5 12.5L14 16L10.5 19.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16.5 19.5H21.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[13px] font-light tracking-tight sm:text-lg">
              Cyan CLI
            </span>
          </Link>

          {/* Center on both <lg (3-item top row) and lg+: Cyan Studios */}
          <a
            href="https://studio.cyancli.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => playSound("click")}
            className="order-2 col-span-2 inline-flex items-center gap-1.5 whitespace-nowrap opacity-90 transition-opacity hover:opacity-100 sm:gap-2.5 lg:order-3"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-4 shrink-0 sm:size-6"
              fill="currentColor"
            >
              <rect x="0" y="0" width="24" height="8" />
              <rect x="0" y="8" width="16" height="8" />
              <rect x="0" y="16" width="8" height="8" />
              <rect x="16" y="16" width="8" height="8" />
            </svg>
            <span className="text-[13px] font-semibold tracking-tight sm:text-lg">
              Cyan Studios
            </span>
          </a>

          {/* Right: Harbour */}
          <Link
            href="/harbour"
            onClick={() => playSound("click")}
            className="order-4 col-span-3 inline-flex items-center gap-2 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100 sm:gap-2.5"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-lg border border-white/10 bg-[#09090b] sm:size-8 sm:rounded-xl">
              <HarbourSymbol className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </span>
            <span className="text-[13px] font-semibold tracking-tight sm:text-lg">
              Harbour
            </span>
          </Link>

          {/* Right-most: Harbour SDK (symbol + SDK pill) */}
          <Link
            href="/sdk"
            onClick={() => playSound("click")}
            className="order-5 col-span-3 inline-flex items-center gap-1.5 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100 sm:gap-2"
          >
            <span className="inline-flex size-6 items-center justify-center rounded-lg border border-white/10 bg-[#09090b] sm:size-8 sm:rounded-xl">
              <HarbourSymbol className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </span>
            <span className="rounded-full border-[1.6px] border-current px-1.5 py-0.5 text-[10px] font-semibold leading-none tracking-wider sm:border-[1.8px] sm:px-2 sm:text-[11px]">
              SDK
            </span>
          </Link>
        </div>
      </section>
      <div className="mx-4 sm:mx-8 md:mx-12">
        <FoundationSection />
      </div>

      <FaqSection
        badge="Cyan CLI · FAQ"
        title="Frequently Asked Questions"
        items={HOME_FAQS}
        subtitle="Common questions about Cyan UI, Harbour, and the TypeScript SDK."
        moreHref="/faq"
        moreLabel="See more FAQs"
      />
    </main>
  );
}
