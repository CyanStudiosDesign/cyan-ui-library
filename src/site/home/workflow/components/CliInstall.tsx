"use client";

import Link from "next/link";
import {
  Box,
  CircleAlert,
  LayoutTemplate,
  MessageSquare,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  ToggleLeft,
  type LucideIcon,
} from "lucide-react";
import {
  CommandTabs,
  type CommandTabItem,
} from "@/components/blocks/command-tabs";
import { FluidButton } from "@/components/blocks/glass-button";
import { playSound } from "@/lib/sound-engine";

const CLI_TAB: CommandTabItem[] = [
  {
    value: "cli",
    label: "Terminal",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "cyan init",
    output: [
      "Initialized Cyan UI config",
      "Ready to add components with cyan ui",
    ],
  },
];

const SURROUNDING_ICONS: {
  id: string;
  label: string;
  icon: LucideIcon;
  dx: number;
  dy: number;
}[] = [
  { id: "btn", label: "Button", icon: Box, dx: -210, dy: -74 },
  { id: "txt", label: "Split Text", icon: Sparkles, dx: -105, dy: -96 },
  { id: "fluid-card", label: "Fluid Card", icon: LayoutTemplate, dx: 105, dy: -96 },
  { id: "dlg", label: "Dialog", icon: CircleAlert, dx: 210, dy: -74 },
  { id: "toast", label: "Toast", icon: MessageSquare, dx: -220, dy: 64 },
  { id: "slider", label: "Slider", icon: SlidersHorizontal, dx: -110, dy: 94 },
  { id: "toggle", label: "Toggle", icon: ToggleLeft, dx: 110, dy: 94 },
  { id: "footer", label: "Footer", icon: LayoutTemplate, dx: 220, dy: 64 },
];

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

export default function CliInstall() {
  return (
    <article className="group relative flex flex-col justify-between bg-canvas p-6 sm:p-7 lg:col-span-1">
      <div className="relative flex min-h-64 flex-1 items-center justify-center overflow-hidden">
        {/* Harbour-hero-style surrounding FluidButton icons */}
        {SURROUNDING_ICONS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              style={{
                left: `calc(50% + ${item.dx}px)`,
                top: `calc(50% + ${item.dy}px)`,
              }}
              className="group/icon absolute hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center sm:flex"
            >
              <FluidButton
                material="clear"
                size="sm"
                interaction="follow"
                shadow={0}
                refraction={0.4}
                aria-label={item.label}
                onClick={() => playSound("click")}
                className="!h-11 !w-11 !min-w-11 !rounded-2xl !px-0 !text-fg-muted hover:!text-fg shrink-0"
              >
                <Icon className="size-4" />
              </FluidButton>
              <span className="pointer-events-none absolute top-full mt-1.5 whitespace-nowrap text-[10px] font-medium text-fg opacity-0 transition-opacity duration-200 group-hover/icon:opacity-100">
                {item.label}
              </span>
            </div>
          );
        })}

        {/* Soft edge vignette fading into bg-canvas */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 68% 72% at 50% 50%, transparent 38%, var(--color-canvas) 95%)",
          }}
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Center single-section CommandTabs */}
        <div className="relative z-20 w-full max-w-sm">
          <CommandTabs items={CLI_TAB} showTabs={false} />
        </div>
      </div>

      <Link
        href="/ui/docs"
        onClick={() => playSound("click")}
        className="relative z-20 mt-6 flex items-end justify-between gap-4"
      >
        <p className="flex flex-col text-sm leading-relaxed text-fg-muted">
          <strong className="font-medium text-fg">
            One command. Editable source.
          </strong>
          Dependencies included. No runtime lock-in.
        </p>
        <CardCornerArrow />
      </Link>
    </article>
  );
}
