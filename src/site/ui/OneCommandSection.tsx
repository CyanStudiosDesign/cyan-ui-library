"use client";

import Link from "next/link";
import { ArrowRight, Box, Terminal } from "lucide-react";
import {
  CommandTabs,
  type CommandTabItem,
} from "@/components/blocks/command-tabs";
import { FluidButton } from "@/components/blocks/glass-button";
import { playSound } from "@/lib/sound-engine";
import ComponentShowcaseCard from "./ComponentShowcaseCard";

const COMMAND_ITEMS: CommandTabItem[] = [
  {
    value: "cli",
    label: "Cyan CLI",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "cyan ui glass-button",
    output: [
      "Checked registry",
      "Created components/blocks/glass-button/FluidButton.tsx",
    ],
  },
  {
    value: "node",
    label: "Node",
    icon: <Box className="size-3.5 text-emerald-400" />,
    command: "npm install -g cyanstudios@latest",
    output: ["added 1 package", "cyanstudios CLI ready"],
  },
  {
    value: "npx",
    label: "npx",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "npx cyanstudios@latest ui glass-button",
    output: [
      "Checked registry",
      "Created components/blocks/glass-button/FluidButton.tsx",
    ],
  },
];

export default function OneCommandSection() {
  return (
    <section
      aria-labelledby="one-command-heading"
      className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left: Title, Link, CommandTabs */}
        <div className="min-w-0">
          <h2
            id="one-command-heading"
            className="text-2xl font-medium tracking-tight text-fg sm:text-4xl"
          >
            One command. Your code.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-fg-muted sm:text-base">
            Install a component from your terminal. The source goes straight
            into your project.
          </p>

          <div className="mt-6">
            <FluidButton
              asChild
              material="clear"
              size="md"
              interaction="static"
              icon={<ArrowRight className="size-4" />}
              iconPosition="end"
              onClick={() => playSound("click")}
              className="!text-fg"
            >
              <Link href="/ui/docs">Installation guide</Link>
            </FluidButton>
          </div>

          <div className="mt-8">
            <CommandTabs items={COMMAND_ITEMS} />
          </div>
        </div>

        {/* Right: Component Showcase Card */}
        <div className="min-w-0">
          <ComponentShowcaseCard />
        </div>
      </div>
    </section>
  );
}
