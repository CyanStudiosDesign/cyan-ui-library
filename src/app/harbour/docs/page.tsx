"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal } from "lucide-react";
import { CodeBlock } from "@/components/blocks/code-block";
import { CommandTabs } from "@/components/blocks/command-tabs";
import { useTheme } from "@/components/providers/theme";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";

interface SidebarItem {
  id: string;
  label: string;
}

interface SidebarGroup {
  category: string;
  items: SidebarItem[];
}

const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    category: "Start here",
    items: [
      { id: "what-is-harbour", label: "What is Harbour?" },
      { id: "requirements", label: "Requirements" },
      { id: "install-create", label: "Install & Create" },
    ],
  },
  {
    category: "Backend & Config",
    items: [
      { id: "folder-layout", label: "Generated Folder" },
      { id: "database-config", label: "Database & Env" },
      { id: "project-config", label: "Project YAML" },
      { id: "dashboard", label: "Using Dashboard" },
      { id: "graphql", label: "GraphQL API" },
      { id: "permissions", label: "Users & Permissions" },
    ],
  },
  {
    category: "Operations & Cloud",
    items: [
      { id: "storage-s3", label: "Files & S3 Buckets" },
      { id: "realtime", label: "Realtime" },
      { id: "backup-upgrade", label: "Backup & Upgrades" },
      { id: "hosting-limits", label: "Hosting & Limits" },
      { id: "troubleshooting", label: "Troubleshooting" },
    ],
  },
];

const ALL_SECTION_IDS = SIDEBAR_GROUPS.flatMap((g) => g.items.map((i) => i.id));

const CREATE_BACKEND_TABS = [
  {
    value: "npm",
    label: "npm",
    command: "npm install -g cyanstudios@latest && cyan create backend",
  },
  {
    value: "npx",
    label: "npx",
    command: "npx cyanstudios@latest create backend",
  },
];

const LIFECYCLE_CMD = `cyan backend start          # Start in background and print URLs
cyan backend status         # Inspect running status and database mode
cyan backend list           # List registered local backend installations
cyan backend stop           # Gracefully stop the backend server`;

const FOLDER_LAYOUT_CODE = `backend/
  cyan.backend.json         # Project ID, ports, database mode, origins, binary paths
  cyan.backend.lock.json    # Installed backend release version and binary checksums
  .env                      # Environment secrets and runtime overrides (do not commit)
  runtime/
    bin/                    # cyan-server and cyan-setup executables
    postgres/               # Embedded PostgreSQL runtime (if embedded mode)
    logs/                   # server.log and runtime logs
    process.json            # Active process tracking metadata
  data/
    postgres/               # Embedded PostgreSQL data cluster
    uploads/                # Local uploaded files (if local storage)
    runtime/                # Persistent signing keys / credentials
    logs/                   # Operational logs
    installation.json       # Setup completion marker
  backups/                  # Local backup snapshots`;

const ENV_VARS_CODE = `# Server & Networking
GB_ADDR=:8080
GB_ALLOWED_ORIGINS=http://localhost:3000,https://app.example.com
GB_COOKIE_SECURE=true
GB_TRUST_PROXY_HEADERS=true

# Database
GB_DB_MODE=embedded         # "embedded" or "external"
GB_EXTERNAL_DSN=postgres://user:pass@host:5432/harbour?sslmode=require

# Storage (local or s3)
GB_STORAGE_PROVIDER=local   # "local" or "s3"
GB_LOCAL_UPLOAD_DIR=./data/uploads
GB_MAX_UPLOAD_MB=25

# S3 / R2 / MinIO (when GB_STORAGE_PROVIDER=s3)
GB_S3_BUCKET=my-harbour-bucket
GB_S3_REGION=us-east-1
GB_S3_ENDPOINT=https://s3.example.com
GB_S3_ACCESS_KEY=...
GB_S3_SECRET_KEY=...
GB_S3_FORCE_PATH_STYLE=false`;

const PROJECT_CONFIG_CODE = `version: 1

project:
  name: Harbour App
  public_url: https://api.example.com

api:
  rest:
    enabled: true
  graphql:
    enabled: true
    path: /graphql
  collections:
    notes:
      rest: true
      graphql: true
      fields:
        - id
        - title
        - body
        - created_at
    internal_events:
      rest: false
      graphql: false

# Keep credentials in .env. YAML accepts \${ENV_VAR} references.
auth:
  enabled: true
  allow_registration: true
  providers:
    google:
      enabled: true
      client_id: \${GB_OAUTH_GOOGLE_CLIENT_ID}
      client_secret: \${GB_OAUTH_GOOGLE_CLIENT_SECRET}`;

const GRAPHQL_CODE = `# GraphQL is configured in .harbour/config.yaml
curl https://api.example.com/graphql \\\
  -H 'Content-Type: application/json' \\\
  -d '{"query":"query { notes { id title created_at } }"}'`;

const BACKUP_UPGRADE_CODE = `# Diagnostics & Health
cyan backend doctor
cyan backend doctor --json

# Snapshots & Recovery
cyan backend backup
cyan backend restore --from /absolute/path/to/backup
cyan backend secrets rotate

# External PostgreSQL Backup / Restore
cyan backend backup --pg-bin /path/to/postgresql/bin
cyan backend restore --from /path/to/backup --pg-bin /path/to/postgresql/bin

# Schema Export / Diff / Apply (requires admin auth)
cyan backend schema export --out cyan.schema.json
cyan backend schema diff --file cyan.schema.json
cyan backend schema apply --file cyan.schema.json

# Upgrade Harbour Runtime
cyan backend upgrade`;

export default function HarbourDocsPage() {
  const { theme } = useTheme();
  const [activeId, setActiveId] = useState<string>(ALL_SECTION_IDS[0]);
  const scrollLockRef = useRef<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockRef.current) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0,
      }
    );

    for (const id of ALL_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    playSound("click");
    setActiveId(id);
    scrollLockRef.current = Date.now() + 900;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 pb-32 pt-36 md:grid-cols-[1fr_3fr] lg:gap-16">
        {/* Left Sidebar Navigation */}
        <aside className="hidden md:block">
          <nav
            aria-label="Harbour documentation navigation"
            className="sticky top-36 flex h-[calc(100vh-9rem)] flex-col gap-7 overflow-y-auto overscroll-contain pb-10 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SIDEBAR_GROUPS.map((group) => (
              <div key={group.category} className="flex flex-col gap-1">
                <span className="px-0 pb-1.5 text-sm font-semibold text-fg">
                  {group.category}
                </span>
                {group.items.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "flex w-full items-center rounded-xl border-l-2 py-2 pl-4 pr-3 text-left text-sm transition-all duration-150",
                        isActive
                          ? "border-fg bg-subtle font-medium text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                          : "border-transparent text-fg-muted hover:bg-surface hover:text-fg"
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0">
          <div className="flex flex-col gap-16">
            {/* Section 1: What is Harbour? */}
            <section id="what-is-harbour" className="scroll-mt-36">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-fg">
                  <Terminal className="h-4 w-4" />
                </span>
                <Text variant="h1" className="text-3xl font-semibold tracking-tight text-fg">
                  Harbour Backend Documentation
                </Text>
              </div>
              <Text variant="para" className="mt-4 text-base leading-relaxed text-fg-muted">
                Harbour is a self-hosted Go and PostgreSQL application backend paired with a built-in
                web admin dashboard. It gives frontend applications dynamic collections and schemas,
                authentication and sessions, role-based access rules, file storage, realtime
                subscriptions, and custom extension hooks without writing boilerplate server code.
              </Text>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface p-4">
                  <p className="text-sm font-medium text-fg">1. Cyan CLI</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                    <code className="text-fg">cyanstudios</code> creates, configures, starts,
                    stops, backs up, restores, and upgrades local or hosted Harbour installations.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-4">
                  <p className="text-sm font-medium text-fg">2. Harbour Runtime</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                    Compiled Go binaries (<code className="text-fg">cyan-server</code> &amp;{" "}
                    <code className="text-fg">cyan-setup</code>) serving the REST API, SSE
                    realtime streams, and embedded Svelte dashboard.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface p-4">
                  <p className="text-sm font-medium text-fg">3. Client SDK</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                    <code className="text-fg">@cyanstudios/sdk</code> connects browser or
                    Node.js apps to Harbour records, auth, storage, and realtime events.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Requirements */}
            <section id="requirements" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Requirements
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Harbour runs natively on macOS (arm64/amd64), Linux (amd64/arm64), and Windows
                (amd64). Make sure Node.js 22+ is available for the CLI and frontend toolchain.
              </Text>

              <ul className="mt-5 space-y-2.5 text-sm text-fg">
                <li className="flex gap-2">
                  <span className="text-fg-subtle">&bull;</span>
                  <span>
                    <strong className="text-fg">Node.js 22+</strong> for the{" "}
                    <code className="rounded bg-subtle px-1.5 py-0.5 text-xs text-fg">
                      cyan
                    </code>{" "}
                    CLI and <code className="text-fg">@cyanstudios/sdk</code>.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-fg-subtle">&bull;</span>
                  <span>
                    <strong className="text-fg">PostgreSQL:</strong> Either use Harbour&apos;s
                    managed embedded PostgreSQL runtime (zero manual database install) or supply an
                    external PostgreSQL 15+ DSN.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-fg-subtle">&bull;</span>
                  <span>
                    <strong className="text-fg">Ports:</strong> Defaults to{" "}
                    <code className="rounded bg-subtle px-1.5 py-0.5 text-xs text-fg">
                      8080
                    </code>{" "}
                    for the HTTP API &amp; dashboard and{" "}
                    <code className="rounded bg-subtle px-1.5 py-0.5 text-xs text-fg">
                      54329
                    </code>{" "}
                    when running embedded PostgreSQL.
                  </span>
                </li>
              </ul>
            </section>

            {/* Section 3: Install & Create */}
            <section id="install-create" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Install &amp; Create a Backend
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Install the CLI globally or run it with <code className="text-fg">npx</code>.
                The interactive wizard sets up your project folder, downloads platform binaries,
                initializes PostgreSQL, and creates your first administrator account.
              </Text>

              <div className="mt-6">
                <CommandTabs items={CREATE_BACKEND_TABS} />
              </div>

              <Text variant="para" className="mt-6 text-sm leading-relaxed text-fg-muted">
                Once created, manage the server lifecycle from the project directory or by passing a
                registered project name:
              </Text>

              <div className="mt-4">
                <CodeBlock code={LIFECYCLE_CMD} language="bash" filename="Terminal" />
              </div>
            </section>

            {/* Section 4: Generated Folder Layout */}
            <section id="folder-layout" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Generated Backend Folder Layout
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Every created Harbour project is self-contained. Keep your{" "}
                <code className="text-fg">.env</code>,{" "}
                <code className="text-fg">data/</code>, and{" "}
                <code className="text-fg">backups/</code> directories private and out of
                version control.
              </Text>

              <div className="mt-6">
                <CodeBlock code={FOLDER_LAYOUT_CODE} language="text" filename="backend/" />
              </div>
            </section>

            {/* Section 5: Database & Env */}
            <section id="database-config" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Database Modes &amp; Environment Config
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Harbour supports <strong className="text-fg">embedded</strong> mode for fast
                local development and single-node setups, and{" "}
                <strong className="text-fg">external</strong> mode for managed PostgreSQL
                instances (RDS, Neon, Supabase, Cloud SQL). Configure behavior via{" "}
                <code className="text-fg">.env</code> or{" "}
                <code className="text-fg">cyan backend env set</code>.
              </Text>

              <div className="mt-6">
                <CodeBlock code={ENV_VARS_CODE} language="bash" filename=".env" />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-fg-muted">
                Always add your frontend origin(s) to{" "}
                <code className="text-fg">GB_ALLOWED_ORIGINS</code> so browser CORS requests
                succeed, and enable <code className="text-fg">GB_COOKIE_SECURE=true</code>{" "}
                when terminating TLS in production.
              </p>
            </section>

            {/* Section 6: Project YAML */}
            <section id="project-config" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Project Configuration YAML
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Harbour keeps project behavior in one validated file at{" "}
                <code className="text-fg">.harbour/config.yaml</code>. The dashboard writes this
                file for you, while the file can also be committed and reviewed as code. Invalid
                configuration is rejected without replacing the last valid version.
              </Text>
              <div className="mt-6">
                <CodeBlock code={PROJECT_CONFIG_CODE} language="yaml" filename=".harbour/config.yaml" />
              </div>
              <Text variant="para" className="mt-4 text-sm leading-relaxed text-fg-muted">
                Use YAML to control API exposure and project defaults. Keep secrets in environment
                variables and reference them with <code className="text-fg">ENV_VAR</code> references.
                Collection permissions remain authoritative: YAML decides whether a collection is
                exposed, while Harbour policies decide whether a caller may access it.
              </Text>
            </section>

            {/* Section 7: Dashboard */}
            <section id="dashboard" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Using the Harbour Dashboard
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Open the printed dashboard URL (for example{" "}
                <code className="text-fg">http://localhost:8080/_/</code>) and sign in with
                your administrator account. From the dashboard you can:
              </Text>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Collections & Schema",
                    desc: "Create tables, define typed columns (TEXT, NUMBER, BOOLEAN, JSON, FILE, RELATION), and set constraints or unique indexes.",
                  },
                  {
                    title: "Records & Relations",
                    desc: "Browse, filter, create, edit, and inspect expanded foreign-key relationships directly in the UI.",
                  },
                  {
                    title: "Access & Policy Rules",
                    desc: "Configure per-collection read, create, update, and delete rules plus field-level visibility and owner assignment.",
                  },
                  {
                    title: "Logs, Jobs & Health",
                    desc: "Inspect audit trails, HTTP request logs, background job queues, storage buckets, and database status.",
                  },
                  {
                    title: "API Exposure",
                    desc: "Open GraphQL API or Project Settings to enable GraphQL and choose which collections are exposed through REST or GraphQL.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl border border-border bg-surface p-4"
                  >
                    <p className="text-sm font-medium text-fg">{card.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-fg-muted">{card.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8: GraphQL */}
            <section id="graphql" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                GraphQL API
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                External frontend applications can query exposed collections through the Harbour
                GraphQL endpoint. Enable GraphQL in the dashboard, expose collections under API
                Exposure, and then send POST requests to <code className="text-fg">/graphql</code>.
              </Text>
              <div className="mt-6">
                <CodeBlock code={GRAPHQL_CODE} language="bash" filename="graphql.sh" />
              </div>
              <Text variant="para" className="mt-4 text-sm leading-relaxed text-fg-muted">
                GraphQL uses the same Harbour authentication and collection visibility rules as the
                REST API. A collection must be enabled for GraphQL in YAML or the dashboard, and
                its existing read policy still applies. The current endpoint supports collection
                read queries; mutations, relationship selection, and generated client types are
                planned follow-ups.
              </Text>
            </section>

            {/* Section 9: Permissions */}
            <section id="permissions" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Administrators, Users &amp; Permissions
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Harbour separates <strong className="text-fg">dashboard administrators</strong>{" "}
                from <strong className="text-fg">application users</strong>. Signing in as an app
                user via the SDK never grants dashboard admin access.
              </Text>

              <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-surface text-fg">
                    <tr>
                      <th className="px-4 py-3 font-medium">Policy Mode</th>
                      <th className="px-4 py-3 font-medium">Behavior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-fg-muted">
                    <tr>
                      <td className="px-4 py-3 font-mono text-fg">admin</td>
                      <td className="px-4 py-3">
                        Default for unspecified operations. Only dashboard administrators can access.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-fg">public</td>
                      <td className="px-4 py-3">
                        Anyone, including unauthenticated visitors, can perform the operation.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-fg">authenticated</td>
                      <td className="px-4 py-3">
                        Any signed-in application user with a valid bearer token can access.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-fg">owner</td>
                      <td className="px-4 py-3">
                        Restricts records to the user matching the configured owner field (assigned
                        automatically by the backend on create).
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-fg">role / expression</td>
                      <td className="px-4 py-3">
                        Fine-grained policy expressions checking scoped role memberships or record
                        fields.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 8: Storage & S3 */}
            <section id="storage-s3" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                File Storage &amp; S3 Buckets
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Harbour provides two storage workflows: <strong className="text-fg">FILE</strong>{" "}
                columns attached to collection records (following the record&apos;s own read/write
                and owner policies) and <strong className="text-fg">Storage Buckets</strong>{" "}
                supporting private objects and short-lived signed URLs (max 900s).
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Switch <code className="text-fg">GB_STORAGE_PROVIDER</code> between{" "}
                <code className="text-fg">local</code> (stored under{" "}
                <code className="text-fg">data/uploads/</code>) and{" "}
                <code className="text-fg">s3</code> for AWS S3, Cloudflare R2, or MinIO.
                Default upload limit is 5 MiB (configurable via{" "}
                <code className="text-fg">GB_MAX_UPLOAD_MB</code>).
              </Text>
            </section>

            {/* Section 9: Realtime */}
            <section id="realtime" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Realtime Subscriptions
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Harbour streams committed record changes over Server-Sent Events (SSE). Each
                subscription enforces current collection read permissions and hidden-field rules.
                Clients receive an initial <code className="text-fg">resync</code> event on
                connect and reconnect with exponential backoff if interrupted.
              </Text>
            </section>

            {/* Section 10: Backup, Restore & Upgrades */}
            <section id="backup-upgrade" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Backups, Upgrades &amp; Extensions
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                Use the CLI to run health checks, create consistent snapshots, rotate JWT signing
                keys, manage declarative schemas, or upgrade your Harbour binary release.
              </Text>

              <div className="mt-6">
                <CodeBlock code={BACKUP_UPGRADE_CODE} language="bash" filename="Terminal" />
              </div>

              <Text variant="para" className="mt-4 text-sm leading-relaxed text-fg-muted">
                For custom server logic, use{" "}
                <code className="text-fg">cyan backend extensions init</code> and{" "}
                <code className="text-fg">cyan backend dev</code> to build routes, CRUD hooks,
                auth hooks, and durable background jobs, or compile custom Go entrypoints with{" "}
                <code className="text-fg">pkg/backend</code>,{" "}
                <code className="text-fg">pkg/extensions</code>,{" "}
                <code className="text-fg">pkg/hooks</code>, and{" "}
                <code className="text-fg">pkg/jobs</code>.
              </Text>
            </section>

            {/* Section 11: Hosting & Limits */}
            <section id="hosting-limits" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Hosting &amp; Current Limits
              </Text>
              <Text variant="para" className="mt-3 text-sm leading-relaxed text-fg-muted">
                For production deployments, place Harbour behind a reverse proxy (Caddy, Nginx, or a
                cloud load balancer) terminating TLS, set{" "}
                <code className="text-fg">GB_COOKIE_SECURE=true</code>,{" "}
                <code className="text-fg">GB_TRUST_PROXY_HEADERS=true</code>, and use an
                external managed PostgreSQL instance with S3-compatible object storage.
              </Text>
              <ul className="mt-4 space-y-2 text-sm text-fg-muted">
                <li className="flex gap-2">
                  <span className="text-fg-subtle">&bull;</span>
                  <span>Designed for single-node / primary-instance deployments.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-fg-subtle">&bull;</span>
                  <span>
                    Pagination defaults to 50 records per page and caps at 200 records per request.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-fg-subtle">&bull;</span>
                  <span>
                    Bulk writes accept 1&ndash;100 items per atomic batch; relationship expansion is
                    capped at 3 levels and 500 records overall.
                  </span>
                </li>
              </ul>
            </section>

            {/* Section 12: Troubleshooting */}
            <section id="troubleshooting" className="scroll-mt-36 border-t border-border pt-12">
              <Text variant="h2" className="text-2xl font-semibold tracking-tight text-fg">
                Troubleshooting Quick Reference
              </Text>
              <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-surface text-fg">
                    <tr>
                      <th className="px-4 py-3 font-medium">Symptom</th>
                      <th className="px-4 py-3 font-medium">Resolution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-fg-muted">
                    <tr>
                      <td className="px-4 py-3 font-medium text-fg">CORS / Origin blocked</td>
                      <td className="px-4 py-3">
                        Add your exact frontend URL (scheme + host + port) to{" "}
                        <code className="text-fg">GB_ALLOWED_ORIGINS</code> and restart.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-fg">401 / 403 on collection</td>
                      <td className="px-4 py-3">
                        Check collection operation rules in the dashboard. Default is{" "}
                        <code className="text-fg">admin</code> until explicitly opened.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-fg">Port already in use</td>
                      <td className="px-4 py-3">
                        Run <code className="text-fg">cyan backend status</code> or update{" "}
                        <code className="text-fg">GB_ADDR</code> / saved ports in{" "}
                        <code className="text-fg">cyan.backend.json</code>.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-fg">Startup or DB failure</td>
                      <td className="px-4 py-3">
                        Run <code className="text-fg">cyan backend doctor</code> and inspect{" "}
                        <code className="text-fg">runtime/logs/server.log</code>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
