"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  AudioLines,
  Boxes,
  Code2,
  Database,
  FileCode2,
  FolderArchive,
  KeyRound,
  Layers,
  Menu,
  Plus,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Webhook,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { CodeBlock } from "@/components/blocks/code-block";
import { FluidButton } from "@/components/blocks/glass-button";
import { TextType } from "@/components/text/text-type";
import { FluidMenu } from "@/components/ui/fluid-menu";
import { Input } from "@/components/ui/input-group";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { HarbourCardConstellation } from "./HarbourHeroIcons";

const SDK_SNIPPET = `import { createClient, auth } from '@cyanstudios/sdk';

const cyan = createClient('http://localhost:3000');

await auth.signup(cyan, {
  email: 'alex@example.com',
  password: 'secure-password'
});`;

function CyanLogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={cn("size-8", className)}
      fill="none"
    >
      <circle cx="16" cy="16" r="16" fill="currentColor" className="text-fg" />
      <path
        d="M19.27 2.90a13.5 13.5 0 0 1 9.83 9.83"
        stroke="currentColor"
        className="text-canvas"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M29.10 19.27a13.5 13.5 0 0 1-9.83 9.83M12.73 29.10a13.5 13.5 0 0 1-9.83-9.83M2.90 12.73a13.5 13.5 0 0 1 9.83-9.83"
        stroke="currentColor"
        className="text-fg-subtle"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CardCornerArrow() {
  return (
    <span className="flex shrink-0 items-center justify-center text-fg-muted transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] -rotate-45 group-hover:-rotate-90 group-hover:text-fg">
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M2.5 3.5H5.8L11.2 8.9V3.5H13.5V12.2C13.5 13.05 12.8 13.7 11.95 13.7C11.55 13.7 11.15 13.55 10.85 13.25L2.5 4.9V3.5Z" />
      </svg>
    </span>
  );
}

const PIPELINE_STEPS = [
  { id: "init", label: "Init", icon: Terminal },
  { id: "schema", label: "Schema", icon: Database },
  { id: "build", label: "Build", icon: Layers },
  { id: "ship", label: "Ship", icon: Server },
] as const;

const HARBOUR_TILES: readonly {
  id: string;
  label: string;
  icon: LucideIcon;
  ring: number;
  highlight?: boolean;
}[] = [
  { id: "t1", label: "Keys", icon: KeyRound, ring: 1 },
  { id: "t2", label: "Auth", icon: ShieldCheck, ring: 0, highlight: true },
  { id: "t3", label: "Hooks", icon: Webhook, ring: 1 },
  { id: "t4", label: "Jobs", icon: Workflow, ring: 1 },
  { id: "t5", label: "Storage", icon: FolderArchive, ring: 0, highlight: true },
  { id: "t6", label: "Database", icon: Database, ring: 0, highlight: true },
  { id: "t7", label: "Realtime", icon: Radio, ring: 0, highlight: true },
  { id: "t8", label: "Routes", icon: Code2, ring: 1 },
  { id: "t9", label: "Files", icon: FileCode2, ring: 1 },
  { id: "t10", label: "CLI", icon: Terminal, ring: 1 },
  { id: "t11", label: "UI", icon: Boxes, ring: 1 },
  { id: "t12", label: "Server", icon: Server, ring: 1 },
];

export default function FoundationSection() {
  const [pulseIndex, setPulseIndex] = useState(0);
  const sdkContainerRef = useRef<HTMLDivElement>(null);
  const [sdkScale, setSdkScale] = useState(0.7);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % HARBOUR_TILES.length);
    }, 1100);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const el = sdkContainerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setSdkScale(Math.min(0.85, Math.max(0.42, (w - 8) / 520)));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="foundation-heading"
      className="mx-auto  w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:py-24"
    >
      {/* Top Heading */}
      <div className="max-w-5xl">
        <h2
          id="foundation-heading"
          className="text-2xl font-medium tracking-tight text-fg  lg:text-3xl lg:leading-[1.12]"
        >
          Made in your terminal.
          <span className="block text-fg-muted">One line in. App out.</span>
        </h2>
      </div>

      {/* 4-Step Pipeline Flow + Connector Lines */}
      <div className="mt-12">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {PIPELINE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.id} className="relative flex items-center">
                <div className="flex w-full items-center gap-4 rounded-xl border border-border bg-canvas px-8 py-4 text-sm font-medium text-fg">
                  <Icon className="h-4 w-4 shrink-0 text-fg-muted" />
                  <span>{step.label}</span>
                </div>
                {idx < PIPELINE_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none hidden shrink-0 items-center pl-2 text-fg-subtle sm:flex"
                  >
                    <span className="h-px w-8 bg-current lg:w-12" />
                    <svg
                      viewBox="0 0 8 10"
                      className="-ml-0.5 h-2.5 w-2 shrink-0"
                      fill="none"
                    >
                      <path
                        d="M1.5 1.5L6 5L1.5 8.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                      />
                    </svg>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Taller Stretchable Connector Lines + Crisp Non-Scaling Arrowheads */}
        <div
          aria-hidden="true"
          className="relative hidden h-48 w-full text-border sm:block"
        >
          <svg
            viewBox="0 0 1200 192"
            preserveAspectRatio="none"
            className="h-full w-full"
            fill="none"
          >
            <path
              d="M140 10 V182"
              stroke="currentColor"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M440 10 V84 Q440 102 422 102 H158 Q140 102 140 120"
              stroke="currentColor"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M750 10 V84 Q750 102 732 102 H422"
              stroke="currentColor"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M1060 10 V84 Q1060 102 1042 102 H732"
              stroke="currentColor"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Undistorted Upward Chevron Arrowheads */}
          {[11.67, 36.67, 62.5, 88.33].map((leftPct) => (
            <svg
              key={leftPct}
              viewBox="0 0 8 10"
              style={{ left: `${leftPct}%` }}
              className="absolute top-1 h-2.5 w-2 -translate-x-1/2 -rotate-90 text-fg-subtle"
              fill="none"
            >
              <path
                d="M1.5 1.5L6 5L1.5 8.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          ))}

          {/* Undistorted Downward Chevron Arrowhead into Card 1 */}
          <svg
            viewBox="0 0 8 10"
            style={{ left: "11.67%" }}
            className="absolute bottom-1 h-2.5 w-2 -translate-x-1/2 rotate-90 text-fg-subtle"
            fill="none"
          >
            <path
              d="M1.5 1.5L6 5L1.5 8.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        </div>
      </div>

      {/* 3-Column Bento Cards */}
      <div className="mt-4 grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-border gap-px lg:grid-cols-3 sm:mt-0">
        {/* Card 1: Cyan UI */}
        <div className="group relative flex flex-col justify-between bg-canvas p-6 sm:p-7">
          {/* Visual: Fluid Demo + Bottom-Right FluidMenu */}
          <div className="relative flex h-64 flex-col items-center justify-start gap-2.5 overflow-hidden pt-3">
            <div className="flex w-full max-w-xs items-center justify-center gap-2">
              <FluidButton
                material="clear"
                size="sm"
                interaction="drag"
                aria-label="Add item"
                className="!w-8 !min-w-8 !px-0 shrink-0"
                onClick={() => playSound("click")}
              >
                <Plus className="size-3.5" />
              </FluidButton>

              <div className="min-w-0 flex-1">
                <Input
                  variant="liquid"
                  inputSize="sm"
                  icon={Plus}
                  rightIcon={AudioLines}
                  placeholder="How can I help?"
                  aria-label="Liquid glass input"
                  className="text-fg placeholder:text-fg-subtle"
                />
              </div>

              <FluidButton
                material="clear"
                size="sm"
                interaction="drag"
                aria-label="Clear"
                className="!w-8 !min-w-8 !px-0 shrink-0"
                onClick={() => playSound("click")}
              >
                <X className="size-3.5" />
              </FluidButton>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <FluidButton
                material="clear"
                size="sm"
                interaction="drag"
                onClick={() => playSound("click")}
              >
                New Chat
              </FluidButton>

              <FluidButton
                material="tinted"
                color="#e11d48"
                size="sm"
                interaction="drag"
                icon={<ArrowRight className="size-3.5" />}
                iconPosition="end"
                onClick={() => playSound("click")}
              >
                Read More
              </FluidButton>
            </div>

            <div className="flex w-full max-w-xs justify-start ">
              <TextType
                text="Fluid Components"
                typingSpeed={65}
                deletingSpeed={35}
                pauseDuration={2000}
                loop
                className="text-lg font-semibold tracking-tight text-fg"
              />
            </div>

            {/* Bottom-Right FluidMenu fanning Top-Left */}
            <div className="pointer-events-none absolute bottom-0 right-0 z-20 h-52 w-52 overflow-visible">
              <FluidMenu
                corner="bottom-right"
                direction="top-left"
                blobCount={3}
                centerSize={44}
                blobSize={40}
                radius={82}
                centerColor="#0ea5e9"
                alwaysShowLabels
                triggerLabel="Menu"
                triggerIcon={<Menu className="h-4 w-4" />}
                className="!h-full !w-full"
                options={[
                  {
                    label: "Blocks",
                    icon: <Boxes className="h-4 w-4" />,
                    color: "#3b82f6",
                  },
                  {
                    label: "Kit",
                    icon: <Layers className="h-4 w-4" />,
                    color: "#8b5cf6",
                  },
                  {
                    label: "Motion",
                    icon: <Sparkles className="h-4 w-4" />,
                    color: "#ec4899",
                  },
                ]}
              />
            </div>
          </div>

          <Link
            href="/ui"
            onClick={() => playSound("click")}
            className="mt-6 flex items-end justify-between gap-4"
          >
            <p className="flex flex-col text-sm leading-relaxed text-fg-muted">
              <strong className="font-medium text-fg">Cyan UI.</strong>
              Copy polished React components into code you own.
            </p>
            <CardCornerArrow />
          </Link>
        </div>

        {/* Card 2: Harbour (Scaled Harbour hero constellation) */}
        <div className="group relative flex flex-col justify-between bg-canvas p-6 sm:p-7">
          <div className="relative flex h-64 flex-col items-center justify-center overflow-hidden">
            <HarbourCardConstellation />
          </div>

          <Link
            href="/harbour"
            onClick={() => playSound("click")}
            className="mt-6 flex items-end justify-between gap-4"
          >
            <p className="flex flex-col text-sm leading-relaxed text-fg-muted">
              <strong className="font-medium text-fg">Harbour.</strong> Run
              auth, data, storage and realtime on your own server.
            </p>
            <CardCornerArrow />
          </Link>
        </div>

        {/* Card 3: TypeScript SDK */}
        <div className="group relative flex flex-col justify-between bg-canvas p-6 sm:p-7">
          {/* Visual: CodeBlock showing TypeScript SDK auth signup */}
          <div
            ref={sdkContainerRef}
            className="relative flex h-64 items-center justify-center overflow-hidden"
          >
            <div
              style={{
                width: 520,
                transform: `scale(${sdkScale})`,
              }}
              className="shrink-0 origin-center"
            >
              <CodeBlock
                language="typescript"
                showLineNumbers={false}
                code={SDK_SNIPPET}
                className="text-[11px]"
              />
            </div>
          </div>

          <Link
            href="/sdk/docs"
            onClick={() => playSound("click")}
            className="mt-6 flex items-end justify-between gap-4"
          >
            <p className="flex flex-col text-sm leading-relaxed text-fg-muted">
              <strong className="font-medium text-fg">TypeScript SDK.</strong>{" "}
              Connect your app with a typed client.
            </p>
            <CardCornerArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
