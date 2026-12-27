"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Code2,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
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

const BACKEND_CREATE_TABS: CommandTabItem[] = [
  {
    value: "wizard",
    label: "Interactive",
    command: "cyan create backend shop",
    output: [
      "Saved cyan.backend.json (ports: 8080 / 54329)",
      "Downloaded Harbour runtime & initialized PostgreSQL",
      "First admin ready · http://web.shop.localhost",
    ],
  },
  {
    value: "scripted",
    label: "Non-Interactive",
    command:
      "CYAN_ADMIN_PASSWORD=secret cyan create backend shop --no-wizard --mode embedded --admin-email admin@example.com",
    output: ["Initialized shop in ./shop (embedded PostgreSQL)"],
  },
];

const BACKEND_LIFECYCLE_TABS: CommandTabItem[] = [
  {
    value: "start",
    label: "Start",
    command: "cyan backend start shop",
    output: [
      "Dashboard → http://web.shop.localhost",
      "API       → http://api.shop.localhost/api",
    ],
  },
  {
    value: "status",
    label: "Status",
    command: "cyan backend status shop",
    output: ["State: running · Runtime: v0.4.0 · DB: embedded PostgreSQL"],
  },
  {
    value: "list",
    label: "List",
    command: "cyan backend list --running",
    output: ["shop  running  port 8080  /Users/dev/shop"],
  },
  {
    value: "stop",
    label: "Stop",
    command: "cyan backend stop shop",
    output: ["Verified PID ownership · Harbour stopped cleanly"],
  },
  {
    value: "register",
    label: "Register",
    command: "cyan backend register shop --dir ./shop",
    output: ["Linked project 'shop' to ~/.cyan/projects.json"],
  },
];

const BACKEND_EXT_TABS: CommandTabItem[] = [
  {
    value: "init",
    label: "Init",
    command: "cyan backend extensions init",
    output: ["Scaffolded functions/, hooks/, jobs/, lib/, and tsconfig.json"],
  },
  {
    value: "dev",
    label: "Dev Watch",
    command: "cyan backend dev",
    output: [
      "Watching functions/, hooks/, jobs/...",
      "Rebuilt & reloaded extensions in 42ms",
    ],
  },
  {
    value: "build",
    label: "Build",
    command: "cyan backend build",
    output: ["Type-checked & compiled bundles to .harbour/extensions/"],
  },
  {
    value: "types",
    label: "Types",
    command: "cyan backend types",
    output: ["Generated collection & relation types → generated/database.d.ts"],
  },
];

const BACKEND_SCHEMA_TABS: CommandTabItem[] = [
  {
    value: "export",
    label: "Export",
    command: "cyan backend schema export --out cyan.schema.json",
    output: ["Exported live collections & policies → cyan.schema.json"],
  },
  {
    value: "diff",
    label: "Diff",
    command: "cyan backend schema diff --file cyan.schema.json",
    output: ["+ collection products (4 columns, 2 policies)"],
  },
  {
    value: "apply",
    label: "Apply",
    command: "cyan backend schema apply --file cyan.schema.json",
    output: ["Applied transactional schema update"],
  },
];

const BACKEND_ENV_TABS: CommandTabItem[] = [
  {
    value: "set",
    label: "Set",
    command: "cyan backend env set GB_ALLOWED_ORIGINS http://localhost:3000",
    output: ["Saved GB_ALLOWED_ORIGINS in .env (restart backend to apply)"],
  },
  {
    value: "get",
    label: "Get",
    command: "cyan backend env get GB_ALLOWED_ORIGINS",
    output: ["http://localhost:3000"],
  },
  {
    value: "list",
    label: "List",
    command: "cyan backend env list",
    output: ["GB_ALLOWED_ORIGINS=***", "GB_DB_MODE=***"],
  },
  {
    value: "unset",
    label: "Unset",
    command: "cyan backend env unset GB_ALLOWED_ORIGINS",
    output: ["Removed GB_ALLOWED_ORIGINS from .env"],
  },
];

const BACKEND_MAINTENANCE_TABS: CommandTabItem[] = [
  {
    value: "doctor",
    label: "Doctor",
    command: "cyan backend doctor",
    output: ["Config: ok · Runtime checksums: ok · Database: healthy"],
  },
  {
    value: "backup",
    label: "Backup",
    command: "cyan backend backup",
    output: ["Saved DB, uploads, config & runtime → backups/shop-20261226.tar.gz"],
  },
  {
    value: "restore",
    label: "Restore",
    command: "cyan backend restore --from ./backups/shop-20261226.tar.gz",
    output: ["Verified checksums · Restored snapshot cleanly"],
  },
  {
    value: "upgrade",
    label: "Upgrade",
    command: "cyan backend upgrade shop",
    output: ["Created pre-upgrade backup · Applied migrations · Upgraded runtime"],
  },
];

const BACKEND_RECOVERY_TABS: CommandTabItem[] = [
  {
    value: "admins",
    label: "List Admins",
    command: "cyan backend admin list",
    output: ["1  admin@example.com"],
  },
  {
    value: "reset-pw",
    label: "Reset Password",
    command: "cyan backend admin reset-password --id 1",
    output: ["Updated password hash & revoked active admin sessions"],
  },
  {
    value: "set-email",
    label: "Set Email",
    command: "cyan backend admin set-email --id 1 --email owner@example.com",
    output: ["Updated admin email & recorded audit entry"],
  },
  {
    value: "rotate",
    label: "Rotate Secrets",
    command: "cyan backend secrets rotate",
    output: ["Created recovery backup · Rotated JWT signing key"],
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

export default function CyanCliDocsPage() {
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
            CLI 1.2.0 · Node.js 22+
          </span>
          <Text
            variant="h1"
            className="text-3xl font-normal tracking-tight text-fg sm:text-5xl"
          >
            Build the UI. Run the backend.
          </Text>
          <Text
            variant="lead"
            className="max-w-3xl text-sm font-light leading-relaxed text-fg-muted sm:text-base"
          >
            One CLI to own your UI components and self-host your backend.
          </Text>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <FluidButton
              asChild
              material="tinted"
              color="#09090b"
              size="md"
              icon={<Boxes className="size-4" />}
            >
              <Link href="/ui/docs">UI Library Docs</Link>
            </FluidButton>
            <FluidButton
              asChild
              material="tinted"
              color="#09090b"
              size="md"
              icon={<Server className="size-4" />}
            >
              <Link href="/harbour/docs">Harbour Docs</Link>
            </FluidButton>
            <FluidButton
              asChild
              material="tinted"
              color="#09090b"
              size="md"
              icon={<Code2 className="size-4" />}
            >
              <Link href="/sdk/docs">SDK Docs</Link>
            </FluidButton>
          </div>
        </header>

        {/* Quick Setup */}
        <section className="flex flex-col gap-3">
          <CommandTabs
            className="max-w-2xl"
            items={[
              {
                value: "install",
                label: "Install",
                icon: <Terminal className="size-3.5 text-fg-muted" />,
                command: "npm install -g cyanstudios@latest",
              },
              {
                value: "frontend",
                label: "Frontend",
                icon: <Boxes className="size-3.5 text-fg-muted" />,
                command: "cyan init",
              },
              {
                value: "backend",
                label: "Backend",
                icon: <Server className="size-3.5 text-fg-muted" />,
                command: "cyan create backend",
              },
            ]}
          />
          <p className="text-xs leading-relaxed text-fg-muted">
            The package exposes <code className="font-mono text-fg">cyan</code>{" "}
            as executable name. Use{" "}
            <code className="font-mono text-fg">npx cyanstudios</code> without a
            global installation.
          </p>
        </section>

        {/* Two Sides: Frontend & Backend */}
        <section className="grid gap-4 sm:grid-cols-2">
          <FluidButton
            asChild
            material="tinted"
            color="#0ea5e9"
            size="xl"
            wobble={0.2}
            pull={false}
            className="!h-auto !w-full flex !justify-start !rounded-radius !px-5 !py-4 text-left"
          >
            <Link href="#ui-cli-commands">
              <span className="flex w-full items-center justify-between gap-3.5">
                <span className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/15 text-white">
                    <Boxes className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight text-white">
                      Frontend · Cyan UI
                    </span>
                    <span className="mt-0.5 block text-xs font-normal text-white/80">
                      Copy-paste tactile React &amp; Next.js components
                    </span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-white/85" />
              </span>
            </Link>
          </FluidButton>

          <FluidButton
            asChild
            material="tinted"
            color="#f43f5e"
            size="xl"
            wobble={0.2}
            pull={false}
            className="!h-auto !w-full flex !justify-start !rounded-radius !px-5 !py-4 text-left"
          >
            <Link href="#harbour-backend-workflow">
              <span className="flex w-full items-center justify-between gap-3.5">
                <span className="flex min-w-0 items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/15 text-white">
                    <Server className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight text-white">
                      Backend · Harbour
                    </span>
                    <span className="mt-0.5 block text-xs font-normal text-white/80">
                      Self-hosted Go + PostgreSQL runtime
                    </span>
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-white/85" />
              </span>
            </Link>
          </FluidButton>
        </section>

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

        {/* Harbour Backend Workflow */}
        <section
          id="harbour-backend-workflow"
          className="flex flex-col gap-10 border-t border-border pt-12 scroll-mt-24"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <Server className="h-4 w-4 text-fg-muted" />
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Harbour Backend Workflow
              </Text>
            </div>
            <Text variant="para" className="mt-2 text-sm text-fg-muted">
              Scaffold a self-hosted Go + PostgreSQL backend, run it locally, and extend it with
              TypeScript routes, hooks, and declarative schemas.
            </Text>
          </div>

          <div>
            <StepHeader
              step="Step 01"
              title="Create a Harbour backend"
              subtitle="Runs the setup wizard, installs platform Go binaries, and initializes PostgreSQL and your first admin."
            />
            <CommandTabs items={BACKEND_CREATE_TABS} />
          </div>

          <div>
            <StepHeader
              step="Step 02"
              title="Start, inspect, and manage projects"
              subtitle="Run Harbour in the background, check process & database health, or link moved project folders."
            />
            <CommandTabs items={BACKEND_LIFECYCLE_TABS} />
          </div>

          <div>
            <StepHeader
              step="Step 03"
              title="Build extensions & generate types"
              subtitle="Add custom routes, CRUD hooks, and background jobs in TypeScript, hot-reload during dev, and generate `database.d.ts`."
            />
            <CommandTabs items={BACKEND_EXT_TABS} />
          </div>

          <div>
            <StepHeader
              step="Step 04"
              title="Export, diff & apply schemas"
              subtitle="Version-control your collection schema in `cyan.schema.json` and apply changes transactionally."
            />
            <CommandTabs items={BACKEND_SCHEMA_TABS} />
          </div>
        </section>

        {/* Ops & Recovery */}
        <section className="flex flex-col gap-8 border-t border-border pt-12">
          <div>
            <div className="flex items-center gap-2.5">
              <Wrench className="h-4 w-4 text-fg-muted" />
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Env, Backups &amp; Recovery
              </Text>
            </div>
            <Text variant="para" className="mt-2 text-sm text-fg-muted">
              Manage private `.env` settings, run diagnostics and snapshots, or recover dashboard
              admin access from the host.
            </Text>
          </div>

          <div>
            <h3 className="mb-1.5 text-sm font-semibold text-fg">Environment (.env)</h3>
            <p className="mb-3 text-xs text-fg-muted">
              Configure origins, database DSNs, and storage keys. Restart Harbour after changes.
            </p>
            <CommandTabs items={BACKEND_ENV_TABS} />
          </div>

          <div>
            <h3 className="mb-1.5 text-sm font-semibold text-fg">
              Diagnostics, Backups &amp; Upgrades
            </h3>
            <p className="mb-3 text-xs text-fg-muted">
              Verify runtime health, snapshot database &amp; uploads, or upgrade Harbour binaries
              safely.
            </p>
            <CommandTabs items={BACKEND_MAINTENANCE_TABS} />
          </div>

          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-fg-muted" />
              <h3 className="text-sm font-semibold text-fg">Admin &amp; Secret Recovery</h3>
            </div>
            <p className="mb-3 text-xs text-fg-muted">
              Host-level recovery when locked out of the dashboard, plus JWT signing key rotation.
            </p>
            <CommandTabs items={BACKEND_RECOVERY_TABS} />
          </div>
        </section>
      </div>
    </div>
  );
}
