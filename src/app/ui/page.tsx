"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import { RippleDistortion } from "@/components/animations/ripple-distortion";
import { GlassButton } from "@/components/blocks/glass-button";
import { useTheme } from "@/components/providers/theme";
import { ActionButton } from "@/components/ui/action-button";
import { Text } from "@/components/ui/typography";
import { playSound } from "@/lib/sound-engine";
import Testimonial from "@/site/home/testimonial";
import FaqSection, { type FaqEntry } from "@/site/ui/FaqSection";
import OneCommandSection from "@/site/ui/OneCommandSection";

const UI_FAQS: readonly FaqEntry[] = [
  {
    id: "source-owned",
    question: "How does Cyan UI work without a runtime package?",
    answer:
      "Every component is copied directly into your project via `cyan ui <component>`. You own the TypeScript source, Tailwind styles, and motion primitives with zero vendor lock-in.",
  },
  {
    id: "customizing",
    question: "Can I customize the components and theme tokens?",
    answer:
      "Yes. Because the source lives in your repository, you can edit the JSX, Tailwind classes, CSS theme variables, and spring physics directly.",
  },
  {
    id: "motion-sounds",
    question: "Are animations and sound effects optional?",
    answer:
      "Yes. All spring animations respect `prefers-reduced-motion`, and UI sound feedback can be tuned or muted globally through `SoundProvider`.",
  },
  {
    id: "frameworks",
    question: "Which React frameworks are supported?",
    answer:
      "Cyan UI components work in Next.js (App Router and Pages Router), Vite, Remix, and any React 18+ setup configured with Tailwind CSS.",
  },
  {
    id: "ai-tools",
    question: "Does it work with AI coding tools?",
    answer:
      "Yes. Because every component is copied as plain TypeScript and Tailwind source into your project, any AI coding assistant can read, edit, and extend it directly.",
  },
  {
    id: "commercial",
    question: "Can I use Cyan UI in commercial projects?",
    answer:
      "Yes. You can use the components in personal, client, and commercial products without attribution requirements.",
  },
];

export default function UiHomePage() {
  const router = useRouter();
  const { theme } = useTheme();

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
      <section className="relative flex min-h-[75vh] w-full flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <RippleDistortion
            src="/ComponentsDemo.png"
            trigger="both"
            quality="medium"
            grayscale={false}
            tintAmount={0.08}
            strength={0.18}
          />
          <div
            className={`absolute inset-0 ${
              theme === "light"
                ? "bg-canvas/75 backdrop-blur-[1px]"
                : "bg-black/60"
            }`}
          />
          <div
            className={`absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t to-transparent ${
              theme === "light"
                ? "from-canvas via-canvas/75"
                : "from-black via-black/75"
            }`}
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <Text
            variant="h1"
            className="text-3xl font-semibold tracking-tight text-fg sm:text-5xl sm:whitespace-nowrap sm:leading-[1.12]"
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
        </div>
      </section>

      <OneCommandSection />
      <Testimonial />
      <FaqSection
        badge="UI Library · FAQ"
        title="UI Frequently Asked Questions"
        items={UI_FAQS}
        subtitle="Answers to common questions about installing, customizing, and shipping Cyan UI components."
        moreHref="/ui/faq"
        moreLabel="See more FAQs"
      />
    </div>
  );
}
