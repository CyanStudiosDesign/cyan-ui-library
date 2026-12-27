"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  AudioLines,
  BookOpen,
  Code2,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { GlassButton } from "@/components/blocks/glass-button";
import { useTheme } from "@/components/providers/theme";
import { ActionButton } from "@/components/ui/action-button";
import { Input } from "@/components/ui/input-group";
import { Text } from "@/components/ui/typography";
import { Transition } from "@/lib/animate";
import { playSound } from "@/lib/sound-engine";
import GetStarted from "@/site/home/GetStarted";
import Testimonial from "@/site/home/testimonial";
import CliInstall from "@/site/home/workflow/components/CliInstall";
import MotionLanguage from "@/site/home/workflow/components/MotionLanguage";
import Responsive from "@/site/home/workflow/components/Responsive";

export default function UiHomePage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [deckHovered, setDeckHovered] = useState(false);
  const [premiumKey, setPremiumKey] = useState(0);
  const [premiumActivated, setPremiumActivated] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const navigate = (href: string) => {
    playSound("click");
    router.push(href);
  };

  return (
    <div
      data-theme={theme}
      className={`relative -mt-20 min-h-screen overflow-hidden transition-colors duration-300 ${
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white"
      }`}
    >
      {/* Subtle ambient glow behind hero for glass refraction on pure black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden"
      >
        <div className="absolute left-1/2 top-[38%] h-[380px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,116,244,0.18)_0%,rgba(56,189,248,0.06)_45%,transparent_72%)] blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 pt-14 text-center">
        <Text
          variant="h1"
          className="text-3xl font-normal tracking-tight text-fg sm:text-5xl sm:whitespace-nowrap sm:leading-[1.12]"
        >
          The UI library that clicks back.
        </Text>

        <Text
          variant="lead"
          className="mt-4 max-w-lg text-sm font-light leading-relaxed text-fg-muted sm:text-base"
        >
          Built for how things feel, not just look.{" "}
          <span className="text-fg">
            Fluid motion, soft sound, and tactile feedback
          </span>
          —take them away, and the web just feels like glass.
        </Text>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <GlassButton
            material="clear"
            size="lg"
            interaction="drag"
            icon={<BookOpen className="size-4" />}
            onClick={() => navigate("/docs")}
          >
            Read Docs
          </GlassButton>

          <ActionButton
            material="tinted"
            color="#0284c7"
            size="lg"
            icon={<ArrowRight className="size-4" />}
            iconPosition="end"
            pendingLabel="Exploring"
            successLabel="Ready"
            onAction={async () => {
              playSound("select");
              await new Promise((resolve) => setTimeout(resolve, 650));
              router.push("/ui/components");
            }}
          >
            Explore
          </ActionButton>
        </div>
      </section>

      {/* Bento Section */}
      <section className="relative mx-auto max-w-6xl px-6 pb-28">
        <div className="mb-8 flex flex-col justify-between gap-3">
          <Text
            variant="h2"
            className="text-3xl font-light tracking-tight text-fg sm:text-4xl"
          >
            What&apos;s inside
          </Text>
          <Text
            variant="muted"
            className="max-w-md text-sm font-light text-fg-muted"
          >
            Open one and drop it into your project. Tactile feedback, sound, and
            fluid motion built in.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Card 1: Fluid Components Showcase */}
          <div
            className={`flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:bg-subtle lg:col-span-12 ${
              deckHovered ? "blur-[2px] opacity-60 scale-[0.99]" : ""
            }`}
          >
            {/* Upper interactive display */}
            <div className="relative mb-4 flex min-h-[240px] flex-col items-center justify-center gap-4 p-4">
              <div className="flex w-full max-w-md items-center justify-center gap-3">
                <GlassButton
                  material="clear"
                  size="md"
                  interaction="drag"
                  aria-label="Add item"
                  className="!w-10 !min-w-10 !px-0 shrink-0"
                  onClick={() => playSound("click")}
                >
                  <Plus className="size-4" />
                </GlassButton>

                <div className="min-w-0 flex-1">
                  <Input
                    variant="liquid"
                    inputSize="md"
                    icon={Plus}
                    rightIcon={AudioLines}
                    placeholder="How can I help?"
                    aria-label="Liquid glass input"
                    className="text-fg placeholder:text-fg-subtle"
                  />
                </div>

                <GlassButton
                  material="clear"
                  size="md"
                  interaction="drag"
                  aria-label="Clear"
                  className="!w-10 !min-w-10 !px-0 shrink-0"
                  onClick={() => playSound("click")}
                >
                  <X className="size-4" />
                </GlassButton>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <GlassButton
                  material="clear"
                  size="md"
                  interaction="drag"
                  onClick={() => playSound("click")}
                >
                  New Chat
                </GlassButton>

                <GlassButton
                  material="tinted"
                  color="#e11d48"
                  size="md"
                  interaction="drag"
                  icon={<ArrowRight className="size-4" />}
                  iconPosition="end"
                  onClick={() => playSound("click")}
                >
                  Read More
                </GlassButton>

                <div className="relative inline-flex items-center justify-center">
                  <ActionButton
                    material="tinted"
                    color="#7c3aed"
                    size="md"
                    resetAfter={0}
                    resetKey={premiumKey}
                    pendingLabel="Activating"
                    successLabel="Unlocked"
                    onAction={async () => {
                      playSound("select");
                      if (resetTimerRef.current) {
                        window.clearTimeout(resetTimerRef.current);
                      }
                      await new Promise((resolve) => setTimeout(resolve, 650));
                      resetTimerRef.current = window.setTimeout(() => {
                        setPremiumActivated(true);
                      }, 1500);
                    }}
                  >
                    Premium
                  </ActionButton>

                  <Transition
                    show={premiumActivated}
                    type="fade"
                    duration={220}
                    className="absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        playSound("click");
                        if (resetTimerRef.current) {
                          window.clearTimeout(resetTimerRef.current);
                          resetTimerRef.current = null;
                        }
                        setPremiumKey((k) => k + 1);
                        setPremiumActivated(false);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-light text-fg-muted transition-colors hover:text-fg"
                    >
                      <span className="inline-flex size-4 items-center justify-center rounded-full border border-border bg-subtle">
                        <RotateCcw className="size-2.5" />
                      </span>
                      <span>Reset</span>
                    </button>
                  </Transition>
                </div>
              </div>
            </div>

            {/* Lower clickable link */}
            <Link
              href="/ui/components"
              onClick={() => playSound("click")}
              className="group flex items-end justify-between gap-4 pt-2"
            >
              <div>
                <Text variant="h3" className="text-sm font-normal text-fg">
                  Fluid Button
                </Text>
                <Text
                  variant="muted"
                  className="mt-0.5 text-sm font-light text-fg-muted"
                >
                  Optical glass buttons, liquid inputs, and spring-driven
                  actions.
                </Text>
              </div>
              <ArrowRight className="size-4 shrink-0 text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-fg" />
            </Link>
          </div>

          {/* Row 2: CLI Install + Responsive */}
          <CliInstall />
          <Responsive />

          {/* Row 3: Motion Language + Templates Deck (Coming Soon) */}
          <MotionLanguage />

          <div
            onMouseEnter={() => setDeckHovered(true)}
            onMouseLeave={() => setDeckHovered(false)}
            className="group relative z-20 flex min-h-[27rem] flex-col justify-between overflow-visible rounded-3xl border border-border bg-surface p-6 transition-colors duration-300 hover:bg-subtle sm:p-8 lg:col-span-5 lg:row-span-2"
          >
            <div className="relative mb-4 flex min-h-[240px] items-center justify-center">
              <div className="relative h-36 w-52">
                {/* Back card 1 */}
                <div className="absolute inset-0 rounded-xl border border-border bg-surface p-3 shadow-2xl transition-transform duration-300 ease-out group-hover:-translate-x-12 group-hover:-translate-y-2 group-hover:-rotate-12">
                  <div className="h-2 w-10 rounded-full bg-subtle" />
                  <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-sky-500/20 to-transparent" />
                </div>

                {/* Back card 2 */}
                <div className="absolute inset-0 rounded-xl border border-border bg-surface p-3 shadow-2xl transition-transform duration-300 ease-out group-hover:-translate-x-4 group-hover:-translate-y-4 group-hover:-rotate-4">
                  <div className="h-2 w-12 rounded-full bg-subtle" />
                  <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-amber-500/20 to-transparent" />
                </div>

                {/* Back card 3 */}
                <div className="absolute inset-0 rounded-xl border border-border bg-surface p-3 shadow-2xl transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-3 group-hover:rotate-6">
                  <div className="h-2 w-10 rounded-full bg-subtle" />
                  <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-fuchsia-500/20 to-transparent" />
                </div>

                {/* Front card */}
                <div className="relative flex h-full flex-col justify-between rounded-xl border border-border bg-gradient-to-br from-surface via-canvas to-subtle p-3.5 shadow-2xl transition-transform duration-300 ease-out group-hover:translate-x-10 group-hover:translate-y-1 group-hover:rotate-12">
                  <div className="flex items-center justify-between">
                    <span className="h-1.5 w-8 rounded-full bg-subtle" />
                    <span className="rounded-full bg-subtle px-2 py-0.5 text-[9px] text-fg-muted">
                      Preview
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-fg">
                      Softfocus
                    </div>
                    <div className="mt-0.5 text-[10px] text-fg-muted">
                      Next.js · Tailwind
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between gap-4 pt-2">
              <div>
                <Text variant="h3" className="text-sm font-normal text-fg">
                  Templates
                </Text>
                <Text
                  variant="muted"
                  className="mt-0.5 text-sm font-light text-fg-muted"
                >
                  coming soon...
                </Text>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonial />
      <GetStarted />
    </div>
  );
}
