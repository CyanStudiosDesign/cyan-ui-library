"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Terminal } from "lucide-react";
import { CommandTabs, type CommandTabItem } from "@/components/blocks/command-tabs";
import { FluidButton } from "@/components/blocks/glass-button";
import { useTheme } from "@/components/providers/theme";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";

const INSTALL_TABS: CommandTabItem[] = [
  {
    value: "npm",
    label: "npm",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "npm install -g cyanstudios@latest && cyan --version",
    output: ["added 1 package in 2.4s", "cyanstudios v1.2.0"],
  },
  {
    value: "npx",
    label: "npx",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "npx cyanstudios@latest --help",
    output: ["Usage: cyan [options] [command]", "Cyan UI components and self-hosted backend CLI"],
  },
  {
    value: "pnpm",
    label: "pnpm",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "pnpm add -g cyanstudios@latest && cyan --version",
    output: ["cyanstudios v1.2.0"],
  },
  {
    value: "bun",
    label: "bun",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "bun add -g cyanstudios@latest && cyan --version",
    output: ["cyanstudios v1.2.0"],
  },
];

const VERIFY_UPDATE_TABS: CommandTabItem[] = [
  {
    value: "version",
    label: "Version",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "cyan --version",
    output: ["cyanstudios v1.2.0"],
  },
  {
    value: "help",
    label: "Help",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "cyan --help",
    output: ["Usage: cyan [options] [command]"],
  },
  {
    value: "update",
    label: "Update",
    icon: <Terminal className="size-3.5 text-fg-muted" />,
    command: "cyan update",
    output: ["Updated cyanstudios globally via npm"],
  },
];

const UI_INIT_TABS: CommandTabItem[] = [
  {
    value: "init",
    label: "cyan init",
    command: "cyan init",
    output: [
      "Detected Next.js App Router + Tailwind CSS",
      "Created cyan.config.json (aliases: @/components)",
    ],
  },
  {
    value: "force",
    label: "Overwrite",
    command: "cyan init --force",
    output: ["Overwrote cyan.config.json with default paths"],
  },
];

const UI_BROWSE_TABS: CommandTabItem[] = [
  {
    value: "all",
    label: "All",
    command: "cyan list",
    output: [
      "ui (28) · blocks (18) · text (7) · animate (4) · field (3) · providers (1)",
    ],
  },
  {
    value: "blocks",
    label: "Blocks",
    command: "cyan ls blocks",
    output: ["picker, command-tabs, code-block, date-reel, fluid-button, timeline..."],
  },
  {
    value: "text",
    label: "Text",
    command: "cyan ls text",
    output: ["circular-text, count-up, fold-text, fuzzy-text, rotating-text, split-text"],
  },
];

const UI_ADD_TABS: CommandTabItem[] = [
  {
    value: "single",
    label: "Single",
    command: "cyan ui fluid-button",
    output: [
      "Resolved dependencies: lucide-react",
      "Copied src/components/blocks/glass-button/",
      "Copied src/lib/sound-engine.ts & src/motion/wavy.ts",
    ],
  },
  {
    value: "category",
    label: "Category",
    command: "cyan ui text",
    output: ["Copied 6 components into src/components/text/"],
  },
  {
    value: "force",
    label: "Refresh",
    command: "cyan ui fluid-button --force",
    output: ["Updated existing files in src/components/blocks/glass-button/"],
  },
  {
    value: "no-install",
    label: "No Install",
    command: "cyan ui picker --no-install",
    output: ["Copied source files (skipped package installation)"],
  },
];

const UI_UPDATE_TABS: CommandTabItem[] = [
  {
    value: "global",
    label: "Global",
    command: "cyan update",
    output: ["Updated cyanstudios globally via npm"],
  },
  {
    value: "local",
    label: "Local",
    command: "cyan update --local",
    output: ["Updated cyanstudios in package.json"],
  },
  {
    value: "dry-run",
    label: "Dry Run",
    command: "cyan update --dry-run",
    output: ["Would run: npm install -g cyanstudios@latest"],
  },
];

function StepHeader({
  step,
  title,
  subtitle,
}: {
  step?: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-4">
      {step ? (
        <span className="mb-1.5 inline-block rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-fg-muted">
          {step}
        </span>
      ) : null}
      <h3 className="text-lg font-semibold tracking-tight text-fg">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{subtitle}</p>
    </div>
  );
}

export default function UiDocsPage() {
  const { theme } = useTheme();

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen px-6 pb-28 pt-36 transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        {/* Hero */}
        <header className="flex flex-col items-start gap-4">
          <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted">
            UI Library Documentation
          </span>
          <Text
            variant="h1"
            className="text-3xl font-normal tracking-tight text-fg sm:text-5xl"
          >
            Build interfaces that click back.
          </Text>
          <Text
            variant="lead"
            className="max-w-3xl text-sm font-light leading-relaxed text-fg-muted sm:text-base"
          >
            Initialize your frontend project, browse components, and copy editable React &amp; Next.js source straight into your repository.
          </Text>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <FluidButton
              asChild
              material="tinted"
              color="#0ea5e9"
              size="md"
              icon={<ArrowRight className="size-4" />}
              iconPosition="end"
            >
              <Link href="/ui/components">Explore Components</Link>
            </FluidButton>
          </div>
        </header>

        {/* Installation Guide */}
        <section id="installation" className="flex flex-col gap-6 border-t border-border pt-12 scroll-mt-24">
          <div>
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-fg-muted" />
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Installation Guide
              </Text>
            </div>
            <Text variant="para" className="mt-2 text-sm text-fg-muted">
              Requires Node.js 22 or newer. Install globally for the{" "}
              <code className="font-mono text-fg">cyan</code> command, or run on demand with{" "}
              <code className="font-mono text-fg">npx cyanstudios</code>.
            </Text>
          </div>
          <CommandTabs items={INSTALL_TABS} />

          <div className="pt-2">
            <StepHeader
              title="Verify & keep up to date"
              subtitle="Check your installed CLI version, inspect available flags, or update `cyanstudios` to the latest release."
            />
            <CommandTabs items={VERIFY_UPDATE_TABS} />
          </div>
        </section>

        {/* Frontend UI Workflow */}
        <section
          id="ui-cli-commands"
          className="flex flex-col gap-10 border-t border-border pt-12 scroll-mt-24"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-fg-muted" />
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Frontend UI Workflow
              </Text>
            </div>
            <Text variant="para" className="mt-2 text-sm text-fg-muted">
              Initialize your project once, browse the registry, and copy components straight into
              your repository.
            </Text>
          </div>

          <div>
            <StepHeader
              step="Step 01"
              title="Initialize your frontend project"
              subtitle="Writes `cyan.config.json` with component destinations and import aliases."
            />
            <CommandTabs items={UI_INIT_TABS} />
          </div>

          <div>
            <StepHeader
              step="Step 02"
              title="Browse available components"
              subtitle="Inspect bundled components across `ui`, `blocks`, `text`, `animate`, `field`, and `providers`."
            />
            <CommandTabs items={UI_BROWSE_TABS} />
          </div>

          <div>
            <StepHeader
              step="Step 03"
              title="Add components to your codebase"
              subtitle="Copies component source, utility/motion helpers, and installs any missing npm dependencies automatically."
            />
            <CommandTabs items={UI_ADD_TABS} />
          </div>

          <div>
            <StepHeader
              step="Step 04"
              title="Keep the CLI updated"
              subtitle="Updates `cyanstudios` through your package manager. To refresh already-copied components, re-run `cyan ui <name> --force`."
            />
            <CommandTabs items={UI_UPDATE_TABS} />
          </div>
        </section>
      </div>
    </div>
  );
}
