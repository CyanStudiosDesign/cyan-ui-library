import Link from "next/link";
import {
  Braces,
  Code2,
  Database,
  FileCode2,
  FolderArchive,
  Globe,
  KeyRound,
  Radio,
  Webhook,
} from "lucide-react";
import {
  CommandTabs,
  type CommandTabItem,
} from "@/components/blocks/command-tabs";
import { FluidButton } from "@/components/blocks/glass-button";
import {
  TerminalPlay,
  type TerminalStep,
} from "@/components/blocks/terminal-play";
import HarbourHeroIcons from "@/site/harbour/HarbourHeroIcons";
import ExploreDocsButton from "./ExploreDocsButton";

function CyanCliIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="size-4 shrink-0"
      fill="none"
    >
      <rect
        x="3.5"
        y="3.5"
        width="25"
        height="25"
        rx="6"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M10.5 12.5L14 16L10.5 19.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 19.5H21.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const HARBOUR_INSTALL_TABS: CommandTabItem[] = [
  {
    value: "cli",
    label: "Cyan CLI",
    icon: <CyanCliIcon />,
    command: "cyan create backend",
  },
  {
    value: "npx",
    label: "npx",
    command: "npx cyanstudios@latest create backend",
  },
  {
    value: "pnpm",
    label: "pnpm",
    command: "pnpm dlx cyanstudios@latest create backend",
  },
  {
    value: "bun",
    label: "bun",
    command: "bunx cyanstudios@latest create backend",
  },
];

const HARBOUR_TERMINAL_SCRIPT: TerminalStep[] = [
  { type: "command", text: "cyan create backend shop" },
  {
    type: "spinner",
    text: "Initializing PostgreSQL & Harbour runtime...",
    duration: 3000,
    done: "Created backend project shop",
    status: "success",
  },
  { type: "pause", duration: 600 },
  { type: "command", text: "cyan backend start shop" },
  {
    type: "output",
    lines: [
      "Dashboard  http://web.shop.localhost",
      "API        http://api.shop.localhost/api",
    ],
  },
];

const PLATFORM_FEATURES = [
  {
    icon: KeyRound,
    title: "Authentication",
    description: "Users, sessions, and role-based access control.",
  },
  {
    icon: FolderArchive,
    title: "Storage",
    description: "Local and S3-compatible file uploads with signed URLs.",
  },
  {
    icon: Radio,
    title: "Realtime",
    description: "Live record subscriptions over WebSockets.",
  },
  {
    icon: Braces,
    title: "GraphQL",
    description: "Typed queries and mutations from your schema.",
  },
  {
    icon: Database,
    title: "PostgreSQL",
    description: "Embedded locally or connected to your own instance.",
  },
  {
    icon: Globe,
    title: "Generated APIs",
    description: "REST endpoints ready as soon as you add a collection.",
  },
  {
    icon: Code2,
    title: "Functions",
    description: "Custom TypeScript routes running next to your data.",
  },
  {
    icon: Webhook,
    title: "Hooks & Jobs",
    description: "Lifecycle validation hooks and scheduled background work.",
  },
  {
    icon: FileCode2,
    title: "Typed SDK",
    description: "End-to-end TypeScript types generated from your tables.",
  },
] as const;

const SYSTEM_PILLARS = [
  {
    number: "01",
    title: "Shape your backend",
    description:
      "Define your data, users, permissions, and workflows in a clear, flexible system.",
  },
  {
    number: "02",
    title: "Keep everything moving",
    description:
      "Manage APIs, background jobs, realtime updates, and storage without scattered services.",
  },
  {
    number: "03",
    title: "Stay in control",
    description: "Deploy your backend wherever your product belongs.",
  },
] as const;

const mutedText = "text-fg-muted [[data-theme=dark]_&]:text-[#a4a4a4]";
const lineBorder = "border-border [[data-theme=dark]_&]:border-[#282828]";
const sectionCls = `scroll-mt-16 border-t py-[clamp(48px,8vw,96px)] ${lineBorder}`;
const sectionHeadingCls = "mb-[clamp(20px,4vw,38px)] max-w-[680px]";
const sectionTitleCls =
  "m-0 text-balance text-xl font-medium tracking-tight sm:text-2xl";
const sectionDescCls = `mt-3 max-w-[64ch] text-sm leading-[1.65] sm:text-[0.95rem] ${mutedText}`;
const sectionLinkCls =
  "mt-[19px] inline-block text-[0.88rem] text-fg hover:text-link [[data-theme=dark]_&]:text-[#f4f4f4] [[data-theme=dark]_&]:hover:text-[#a3f5df]";

export default function HarbourHomePage() {
  return (
    <div className="min-h-screen -mt-20 pt-20 bg-canvas text-fg [--harbour-bg:var(--color-canvas)] [[data-theme=dark]_&]:bg-black [[data-theme=dark]_&]:text-[#f4f4f4] [[data-theme=dark]_&]:[--harbour-bg:#000000]">
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <section
          className="flex flex-col items-center pt-1 pb-[clamp(46px,6vw,82px)] text-center"
          aria-labelledby="headline"
        >
          <HarbourHeroIcons />
          <h1
            id="headline"
            className="relative z-30 m-0 max-w-[20ch] text-balance text-3xl font-medium tracking-tight sm:text-5xl"
          >
            Give your app a backend.
          </h1>
          <p
            className={`mx-auto mt-[22px] max-w-[54ch] text-pretty text-[clamp(0.94rem,1.45vw,1.06rem)] leading-[1.65] ${mutedText}`}
          >
            Harbour is an open-source, self-hosted backend with PostgreSQL, a
            dashboard, auth, and generated APIs.
          </p>
          <div className="relative z-30 mt-7 flex justify-center">
            <ExploreDocsButton />
          </div>
        </section>

        <section
          id="workflow"
          className={sectionCls}
          aria-labelledby="workflow-title"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="min-w-0">
              <header className="mb-6 max-w-[540px]">
                <h2 id="workflow-title" className={sectionTitleCls}>
                  One command to get started
                </h2>
                <p className={sectionDescCls}>
                  From empty folder to running backend.
                </p>
              </header>
              <CommandTabs
                items={HARBOUR_INSTALL_TABS}
                className="w-full max-w-[540px]"
              />
              <Link className={sectionLinkCls} href="/harbour/docs">
                Follow the setup guide{" "}
                <span className="ms-1" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>

            <div className="min-w-0">
              <TerminalPlay
                script={HARBOUR_TERMINAL_SCRIPT}
                title="Terminal"
                theme="dark"
                windowColor="#09090b"
                accentColor="#ffffff"
                typingSpeed={18}
                lineDelay={500}
                hold={6000}
                height={350}
                className="w-full"
              />
            </div>
          </div>
        </section>

        <section
          className={sectionCls}
          aria-labelledby="platform-features-title"
        >
          <header className={sectionHeadingCls}>
            <h2 id="platform-features-title" className={sectionTitleCls}>
              Everything your backend needs
            </h2>
            <p className={sectionDescCls}>
              Core primitives built in and ready to configure from the dashboard
              or TypeScript.
            </p>
          </header>
          <div className="grid grid-cols-1 mt-20 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <FluidButton
                    material="clear"
                    size="sm"
                    interaction="static"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="!h-10 !w-10 !min-w-10 shrink-0 !rounded-xl !px-0 !text-fg"
                  >
                    <Icon className="size-4" />
                  </FluidButton>
                  <div className="min-w-0">
                    <h3 className="m-0 text-sm font-medium tracking-tight text-fg">
                      {item.title}
                    </h3>
                    <p className={`mt-1 text-sm leading-relaxed ${mutedText}`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className={sectionCls} aria-labelledby="system-title">
          <p
            className={`mb-5 font-mono text-[11px] uppercase tracking-[0.18em] ${mutedText}`}
          >
            How Harbour works
          </p>
          <h2
            id="system-title"
            className="m-0 text-2xl font-medium tracking-[-0.03em] sm:text-4xl"
          >
            A better way to build the backend.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SYSTEM_PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className={`flex min-h-[210px] flex-col justify-between rounded-2xl border bg-surface p-7 [[data-theme=dark]_&]:bg-[#0a0a0c] ${lineBorder}`}
              >
                <span className={`font-mono text-xs ${mutedText}`}>
                  {pillar.number}
                </span>
                <div className="mt-8">
                  <h3 className="m-0 text-base font-medium tracking-tight text-fg sm:text-lg">
                    {pillar.title}
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${mutedText}`}>
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
