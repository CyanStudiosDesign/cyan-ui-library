"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  LayoutDashboard,
  Palette,
  Search,
  Settings,
} from "lucide-react";

import Alert from "@/components/ui/alert/Alert";
import AvatarProfile from "@/components/ui/avatar/AvatarProfile";
import Badge from "@/components/ui/badge/Badge";
import {
  Bar,
  BarChart,
  ChartContainer,
  ChartTooltip,
} from "@/components/ui/chart/Chart";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  CommandTrigger,
} from "@/components/ui/command-menu/CommandMenu";
import Marquee from "@/components/ui/marquee/Marquee";
import TreeView, {
  TreeFolder,
  TreeItem,
} from "@/components/ui/tree-view/TreeView";

const chartData = [
  { label: "Forms", ready: 14, planned: 2 },
  { label: "Navigation", ready: 10, planned: 2 },
  { label: "Feedback", ready: 9, planned: 3 },
  { label: "Layout", ready: 13, planned: 4 },
];

const marqueeItems = [
  ["Button", "button"],
  ["Checkbox", "checkbox"],
  ["Switch", "switch"],
  ["Progress", "progress"],
  ["Select", "select"],
  ["Input Group", "input-group"],
  ["Input OTP", "input-otp"],
  ["Text Area", "text-area"],
  ["Password", "password"],
  ["Range Slider", "range-slider"],
  ["Accordion", "accordion"],
  ["Dialog", "dialog"],
  ["Drawer", "drawer"],
  ["Sheet", "sheet"],
  ["Tooltip", "tooltip"],
  ["Toast", "toast"],
  ["Command Menu", "command-menu"],
  ["Tree View", "tree-view"],
  ["Alert", "alert"],
  ["Chart", "chart"],
  ["Avatar", "avatar"],
  ["Badge", "badge"],
  ["Marquee", "marquee"],
] as const;

const galleryItems = [
  {
    label: "Buttons",
    slug: "button",
    preview: (
      <div className="home-demo-row">
        <span className="home-demo-button home-demo-button-primary">
          Deploy
        </span>
        <span className="home-demo-button home-demo-button-outline">
          Preview
        </span>
      </div>
    ),
  },
  {
    label: "Selection",
    slug: "checkbox",
    preview: (
      <div className="home-demo-row">
        <span className="home-demo-check">
          <i />
          Analytics
        </span>
        <span className="home-demo-switch">
          <i />
        </span>
      </div>
    ),
  },
  {
    label: "Progress",
    slug: "progress",
    preview: (
      <div className="home-demo-progress">
        <span />
      </div>
    ),
  },
  {
    label: "Inputs",
    slug: "input-group",
    preview: <div className="home-demo-input">Search components...</div>,
  },
  {
    label: "Skeleton",
    slug: "skeleton",
    preview: (
      <div className="home-demo-skeleton">
        <i />
        <span />
        <span />
      </div>
    ),
  },
  {
    label: "Spinner",
    slug: "spinner",
    preview: (
      <div className="home-demo-spinner-wrap">
        <span className="home-demo-spinner" />
        Loading state
      </div>
    ),
  },
] as const;

const navigationLinks = [
  { name: "Select", slug: "select", type: "Picker" },
  { name: "Sidebar", slug: "sidebar", type: "Layout" },
  { name: "Tree View", slug: "tree-view", type: "Map" },
  { name: "Tabs", slug: "tabs", type: "Pages" },
] as const;

const quickActionLinks = [
  { name: "Dialog", slug: "dialog", tone: "cyan" },
  { name: "Drawer", slug: "drawer", tone: "blue" },
  { name: "Sheet", slug: "sheet", tone: "purple" },
  { name: "Tooltip", slug: "tooltip", tone: "cyan" },
  { name: "Toast", slug: "toast", tone: "blue" },
  { name: "Alert", slug: "alert", tone: "purple" },
  { name: "Rating", slug: "rating", tone: "yellow" },
  { name: "Accordion", slug: "accordion", tone: "blue" },
] as const;

export default function ComponentShowcase() {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <section className="home-section home-view-reveal">
      <div className="home-section-heading">
        <div>
          <Badge variant="success" severity="outline" size="sm">
            Live component lab
          </Badge>
          <h2>
            See the system
            <span>working together.</span>
          </h2>
        </div>

        <p>
          A compact workspace of real previews, docs links, quick actions and
          smaller interaction states so the library feels active without wasting
          space.
        </p>
      </div>

      <div className="home-lab home-lab-upgraded">
        <header className="home-lab-toolbar">
          <div className="home-lab-dots">
            <i />
            <i />
            <i />
          </div>

          <div className="home-lab-title">
            <LayoutDashboard size={15} />
            Cyan workspace
          </div>

          <div className="home-profile">
            <Badge variant="success" severity="subtle" size="sm">
              System healthy
            </Badge>
            <AvatarProfile
              imageUrl="/favicon.ico"
              imageAlt="Cyan UI profile"
              fallbackText="CY"
            />
          </div>
        </header>

        <div className="home-lab-body">
          <aside className="home-lab-sidebar">
            <div className="home-preview-label">
              <span>Navigation map</span>
              <Link href="/components/tree-view">Open docs -&gt;</Link>
            </div>

            <TreeView
              label="Cyan UI"
              id="cyan-ui"
              defaultOpenIds={["cyan-ui", "components"]}
              className="max-w-none"
            >
              <TreeFolder label="Components" id="components">
                <TreeItem label="Foundations" />
                <TreeItem label="Inputs" />
                <TreeItem label="Navigation" />
              </TreeFolder>
              <TreeFolder label="Menus" id="menus">
                <TreeItem label="Command Menu" />
                <TreeItem label="Dropdown Menu" />
                <TreeItem label="Navigation Menu" />
                <TreeItem label="Context Menu" />
              </TreeFolder>
              <TreeFolder label="Feedback" id="feedback">
                <TreeItem label="Alert" />
                <TreeItem label="Toast" />
                <TreeItem label="Tooltip" />
              </TreeFolder>
              <TreeFolder label="Overlays" id="overlays">
                <TreeItem label="Dialog" />
                <TreeItem label="Drawer" />
                <TreeItem label="Sheet" />
              </TreeFolder>
            </TreeView>

            <div className="home-side-link-grid">
              {navigationLinks.map((item) => (
                <Link
                  key={item.slug}
                  className="home-side-link"
                  href={`/components/${item.slug}`}
                >
                  <span>{item.name}</span>
                  <small>{item.type}</small>
                </Link>
              ))}
            </div>

            <div className="home-sidebar-footer">
              <Settings size={16} />
              Library settings
            </div>
          </aside>

          <main className="home-lab-main">
            <div className="home-chart-heading">
              <div>
                <span>Component coverage</span>
                <strong>46 ready / 11 planned</strong>
              </div>
              <Badge variant="info" severity="subtle" size="sm">
                Live data
              </Badge>
            </div>

            <ChartContainer
              data={chartData}
              height={230}
              className="border-0 p-0 shadow-none"
            >
              <BarChart>
                <Bar dataKey="ready" color="fill-info" />
                <Bar dataKey="planned" color="fill-primary" />
                <ChartTooltip enabled position="top" />
              </BarChart>
            </ChartContainer>

            <div className="home-components-grid">
              {galleryItems.map((item) => (
                <Link
                  key={item.slug}
                  className="home-component-card"
                  href={`/components/${item.slug}`}
                >
                  <span>{item.label}</span>
                  {item.preview}
                </Link>
              ))}
            </div>
          </main>

          <aside className="home-lab-actions">
            <div className="home-preview-label">
              <span>Quick actions</span>
              <Link href="/components/command-menu">Open docs -&gt;</Link>
            </div>

            <Command>
              <CommandTrigger className="home-command-trigger">
                <Search size={16} />
                Search library
                <kbd>Ctrl K</kbd>
              </CommandTrigger>

              <CommandInput placeholder="Search Cyan UI..." />
              <CommandList>
                <CommandEmpty>No component found.</CommandEmpty>

                <CommandGroup heading="Navigate">
                  <CommandItem keywords={["components", "library"]}>
                    <LayoutDashboard size={16} />
                    Components
                    <CommandShortcut>G C</CommandShortcut>
                  </CommandItem>
                  <CommandItem keywords={["documentation", "docs"]}>
                    <FileText size={16} />
                    Documentation
                    <CommandShortcut>G D</CommandShortcut>
                  </CommandItem>
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Appearance">
                  <CommandItem keywords={["theme", "colors"]}>
                    <Palette size={16} />
                    Change theme
                    <CommandShortcut>T</CommandShortcut>
                  </CommandItem>
                  <CommandItem keywords={["settings", "preferences"]}>
                    <Settings size={16} />
                    Settings
                    <CommandShortcut>Ctrl ,</CommandShortcut>
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>

            <div className="home-quick-link-grid">
              {quickActionLinks.map((item) => (
                <Link
                  key={item.slug}
                  className={`home-quick-link home-quick-${item.tone}`}
                  href={`/components/${item.slug}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="home-status-stack">
              <Badge variant="success" severity="subtle" size="sm">
                46 Components
              </Badge>
              <Badge variant="info" severity="subtle" size="sm">
                Dark Mode
              </Badge>
              <Badge variant="info" severity="subtle" size="sm">
                Light Mode
              </Badge>

              <Badge variant="warning" severity="subtle" size="sm">
                11 Planned
              </Badge>
            </div>

            {showAlert ? (
              <Alert
                severity="info"
                variant="subtle"
                title="Preview updated"
                description="Component documentation is synced."
                onClose={() => setShowAlert(false)}
              />
            ) : (
              <button
                className="home-restore-alert"
                type="button"
                onClick={() => setShowAlert(true)}
              >
                Restore alert
              </button>
            )}
          </aside>
        </div>

        <footer className="home-lab-marquee">
          <Marquee
            direction="left"
            speed={0.45}
            gap={24}
            minCopies={3}
            pauseOnHover
            reverseOnScroll
            respectReducedMotion
          >
            <div className="home-marquee-row">
              {marqueeItems.map(([name, slug]) => (
                <Link key={slug} href={`/components/${slug}`}>
                  <span />
                  {name}
                </Link>
              ))}
            </div>
          </Marquee>
        </footer>
      </div>

      <style>{`
        .home-lab-upgraded .home-lab-main {
          gap: 0;
        }

        .home-components-grid {
          display: grid;
          margin-top: 1.35rem;
          gap: 0.8rem;
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .home-component-card {
          display: flex;
          min-height: 7rem;
          padding: 0.9rem;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid var(--color-border);
          border-radius: 1rem;
          color: var(--color-fg);
          background:
            radial-gradient(circle at 100% 0%, rgb(34 211 238 / 8%), transparent 55%),
            color-mix(in srgb, var(--color-surface) 92%, transparent);
          transition:
            border-color 180ms ease,
            transform 180ms ease,
            background 180ms ease;
        }

        .home-component-card:hover {
          border-color: var(--color-info);
          background:
            radial-gradient(circle at 100% 0%, rgb(34 211 238 / 14%), transparent 55%),
            color-mix(in srgb, var(--color-surface) 86%, transparent);
          transform: translateY(-3px);
        }

        .home-component-card > span {
          color: var(--color-fg-muted);
          font-size: 0.72rem;
          font-weight: 600;
        }

        .home-demo-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .home-demo-button {
          display: inline-flex;
          min-height: 2rem;
          padding: 0 0.75rem;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 600;
        }

        .home-demo-button-primary {
          color: var(--color-fg-inverse);
          background: var(--color-inverse);
        }

        .home-demo-button-outline {
          border: 1px solid var(--color-border);
          color: var(--color-fg);
          background: var(--color-canvas);
        }

        .home-demo-check {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: var(--color-fg-muted);
          font-size: 0.72rem;
        }

        .home-demo-check i {
          display: grid;
          width: 1rem;
          height: 1rem;
          place-items: center;
          border-radius: 0.25rem;
          background: var(--color-info);
        }

        .home-demo-check i::before {
          color: white;
          content: "\\2713";
          font-size: 0.65rem;
        }

        .home-demo-switch {
          position: relative;
          display: inline-flex;
          width: 2.2rem;
          height: 1.18rem;
          border-radius: 999px;
          background: color-mix(in srgb, var(--color-info) 72%, var(--color-border));
        }

        .home-demo-switch i {
          position: absolute;
          top: 0.18rem;
          right: 0.18rem;
          width: 0.82rem;
          height: 0.82rem;
          border-radius: 50%;
          background: white;
        }

        .home-demo-progress {
          overflow: hidden;
          height: 0.65rem;
          border-radius: 999px;
          background: color-mix(in srgb, var(--color-border) 58%, transparent);
        }

        .home-demo-progress span {
          display: block;
          width: 78%;
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #0891b2, #6366f1, #d946ef);
        }

        .home-demo-input {
          display: flex;
          min-height: 2.25rem;
          padding: 0 0.75rem;
          align-items: center;
          border: 1px solid var(--color-border);
          border-radius: 0.7rem;
          color: var(--color-fg-muted);
          background: var(--color-canvas);
          font-size: 0.72rem;
        }

        .home-demo-skeleton {
          display: grid;
          gap: 0.45rem;
          grid-template-columns: 2rem 1fr;
        }

        .home-demo-skeleton i,
        .home-demo-skeleton span {
          display: block;
          border-radius: 999px;
          background:
            linear-gradient(90deg, transparent, rgb(255 255 255 / 16%), transparent),
            color-mix(in srgb, var(--color-border) 58%, transparent);
          background-size: 220% 100%;
          animation: homeSkeletonPulse 1.7s ease-in-out infinite;
        }

        .home-demo-skeleton i {
          width: 2rem;
          height: 2rem;
          grid-row: 1 / span 2;
          border-radius: 50%;
        }

        .home-demo-skeleton span {
          height: 0.65rem;
        }

        .home-demo-skeleton span:last-child {
          width: 70%;
        }

        .home-demo-spinner-wrap {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          color: var(--color-fg-muted);
          font-size: 0.72rem;
        }

        .home-demo-spinner {
          width: 1.35rem;
          height: 1.35rem;
          border: 2px solid color-mix(in srgb, var(--color-border) 80%, transparent);
          border-top-color: var(--color-info);
          border-radius: 50%;
          animation: homeSpin 0.9s linear infinite;
        }

        .home-status-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
        }

        .home-side-link-grid {
          display: grid;
          margin-top: 1.25rem;
          gap: 0.55rem;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .home-side-link {
          display: flex;
          min-height: 3.15rem;
          padding: 0.7rem;
          justify-content: center;
          flex-direction: column;
          border: 1px solid var(--color-border);
          border-radius: 0.8rem;
          color: var(--color-fg);
          background:
            radial-gradient(circle at 100% 0%, rgb(34 211 238 / 8%), transparent 58%),
            color-mix(in srgb, var(--color-surface) 88%, transparent);
          transition:
            border-color 180ms ease,
            transform 180ms ease,
            background 180ms ease;
        }

        .home-side-link:hover {
          border-color: var(--color-info);
          background:
            radial-gradient(circle at 100% 0%, rgb(34 211 238 / 14%), transparent 58%),
            color-mix(in srgb, var(--color-surface) 78%, transparent);
          transform: translateY(-2px);
        }

        .home-side-link span {
          overflow: hidden;
          font-size: 0.72rem;
          font-weight: 650;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .home-side-link small {
          margin-top: 0.18rem;
          color: var(--color-fg-muted);
          font-size: 0.62rem;
        }

        .home-quick-link-grid {
          display: grid;
          gap: 0.55rem;
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .home-quick-link {
          display: inline-flex;
          min-height: 2.45rem;
          padding: 0 0.75rem;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--color-border);
          border-radius: 999px;
          color: var(--color-fg);
          background: var(--color-canvas);
          font-size: 0.72rem;
          font-weight: 600;
          text-align: center;
          transition:
            border-color 180ms ease,
            transform 180ms ease,
            background 180ms ease;
        }

        .home-quick-link:hover {
          transform: translateY(-2px);
        }

        .home-quick-cyan:hover {
          border-color: #22d3ee;
          background: rgb(34 211 238 / 10%);
        }

        .home-quick-blue:hover {
          border-color: #6366f1;
          background: rgb(99 102 241 / 10%);
        }

        .home-quick-purple:hover {
          border-color: #d946ef;
          background: rgb(217 70 239 / 10%);
        }

        @keyframes homeSkeletonPulse {
          0% { background-position: 120% 0; }
          100% { background-position: -120% 0; }
        }

        @keyframes homeSpin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 1120px) {
          .home-components-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .home-components-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .home-demo-spinner,
          .home-demo-skeleton i,
          .home-demo-skeleton span {
            animation: none;
          }

          .home-component-card:hover {
            transform: none;
          }

          .home-side-link:hover,
          .home-quick-link:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
