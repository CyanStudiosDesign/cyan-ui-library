"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen, Server, Sparkles } from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import { TextType } from "@/components/text/text-type";
import { ActionButton } from "@/components/ui/action-button";
import { playSound } from "@/lib/sound-engine";
import FoundationSection from "@/site/harbour/FoundationSection";
import { HarbourSymbol } from "@/site/harbour/HarbourLogo";

const HERO_PHRASES = [
  "starts from one command.",
  "comes with crafted components.",
  "runs on your server.",
];

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="relative -mt-20 min-h-screen bg-canvas pt-20 text-fg  md:px-12">
      {/* Minimal Hero Title with TextType */}
      <section className="mx-auto flex min-h-[62vh] w-full flex-col items-start justify-start px-4 py-40 text-start sm:px-8">
        <h1 className="text-xl font-medium tracking-tight text-fg sm:text-2xl lg:text-3xl lg:leading-[1.15]">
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

        <div className="mt-8 flex flex-wrap items-center gap-3">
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
      </section>
      <section className="relative">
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
        className="mx-auto my-16 w-full max-w-[1600px] px-4 sm:my-24 sm:px-8"
      >
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          Built by Cyan Studios
        </p>
        <div className="flex flex-wrap items-center justify-between gap-8 text-fg">
          {/* Left-most: Cyan UI */}
          <Link
            href="/ui"
            onClick={() => playSound("click")}
            className="inline-flex items-center gap-2 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100"
          >
            <Sparkles className="size-5 shrink-0 stroke-[1.75]" />
            <span className="text-lg font-normal tracking-tight">Cyan UI</span>
          </Link>

          {/* Left: Cyan CLI */}
          <Link
            href="/docs"
            onClick={() => playSound("click")}
            className="inline-flex items-center gap-2.5 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="size-6 shrink-0"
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
            <span className="text-lg font-light tracking-tight">Cyan CLI</span>
          </Link>

          {/* Center: Cyan Studios */}
          <a
            href="https://cyan-studios.vercel.app"
            target="_blank"
            rel="noreferrer"
            onClick={() => playSound("click")}
            className="inline-flex items-center gap-2.5 whitespace-nowrap opacity-90 transition-opacity hover:opacity-100"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6 shrink-0"
              fill="currentColor"
            >
              <rect x="0" y="0" width="24" height="8" />
              <rect x="0" y="8" width="16" height="8" />
              <rect x="0" y="16" width="8" height="8" />
              <rect x="16" y="16" width="8" height="8" />
            </svg>
            <span className="text-lg font-semibold tracking-tight">
              Cyan Studios
            </span>
          </a>

          {/* Right: Harbour */}
          <Link
            href="/harbour"
            onClick={() => playSound("click")}
            className="inline-flex items-center gap-2.5 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100"
          >
            <HarbourSymbol className="h-6 w-6" />
            <span className="text-lg font-semibold tracking-tight">
              Harbour
            </span>
          </Link>

          {/* Right-most: Harbour SDK (symbol + SDK pill) */}
          <Link
            href="/sdk/docs"
            onClick={() => playSound("click")}
            className="inline-flex items-center gap-2 whitespace-nowrap opacity-85 transition-opacity hover:opacity-100"
          >
            <HarbourSymbol className="h-6 w-6" />
            <span className="rounded-full border-[1.8px] border-current px-2 py-0.5 text-[11px] font-semibold leading-none tracking-wider">
              SDK
            </span>
          </Link>
        </div>
      </section>

      <FoundationSection />
    </main>
  );
}
