import Link from "next/link";

import { ThemeToggle } from "@/components/ui/theme/ThemeToggle";

type ComponentItem = {
  name: string;
  slug: string;
  description: string;
  tag: string;
};

type ComponentGroup = {
  number: string;
  title: string;
  description: string;
  items: ComponentItem[];
};

const componentGroups: ComponentGroup[] = [
  {
    number: "01",
    title: "Foundations",
    description: "Base primitives for structure, identity and visual language.",
    items: [
      {
        name: "Button",
        slug: "button",
        description: "Primary and secondary actions.",
        tag: "Action",
      },
      {
        name: "Avatar",
        slug: "avatar",
        description: "User imagery and fallbacks.",
        tag: "Identity",
      },
      {
        name: "Badge",
        slug: "badge",
        description: "Compact status labels.",
        tag: "Status",
      },
      {
        name: "Card",
        slug: "card",
        description: "Content containers.",
        tag: "Surface",
      },
      {
        name: "Typography",
        slug: "typography",
        description: "Text scale and hierarchy.",
        tag: "Text",
      },
      {
        name: "Theme",
        slug: "theme",
        description: "Color mode foundations.",
        tag: "System",
      },
    ],
  },
  {
    number: "02",
    title: "Field",
    description: "Controls for forms, choices, secure values and field groups.",
    items: [
      {
        name: "Field",
        slug: "field",
        description: "Field ",
        tag: "Field",
      },
      {
        name: "Checkbox",
        slug: "checkbox",
        description: "Boolean selection.",
        tag: "Choice",
      },
      {
        name: "Input Group",
        slug: "input-group",
        description: "Connected field layout.",
        tag: "Field",
      },
      {
        name: "Input Number",
        slug: "input-number",
        description: "Numeric entry.",
        tag: "Field",
      },
      {
        name: "Input OTP",
        slug: "input-otp",
        description: "One-time password input.",
        tag: "Security",
      },
      {
        name: "Password",
        slug: "password",
        description: "Secure password field.",
        tag: "Security",
      },
      {
        name: "Range Slider",
        slug: "range-slider",
        description: "Range selection.",
        tag: "Control",
      },
      {
        name: "Select",
        slug: "select",
        description: "Choose from options.",
        tag: "Choice",
      },
      {
        name: "Switch",
        slug: "switch",
        description: "Immediate toggle.",
        tag: "Control",
      },
      {
        name: "Text Area",
        slug: "text-area",
        description: "Multi-line input.",
        tag: "Field",
      },
    ],
  },
  {
    number: "03",
    title: "Navigation",
    description: "Menus, maps and navigation surfaces for moving through apps.",
    items: [
      {
        name: "Command Menu",
        slug: "command-menu",
        description: "Keyboard-first launcher.",
        tag: "Search",
      },
      {
        name: "Context Menu",
        slug: "context-menu",
        description: "Contextual actions.",
        tag: "Menu",
      },
      {
        name: "Dropdown Menu",
        slug: "dropdown-menu",
        description: "Grouped actions.",
        tag: "Menu",
      },
      {
        name: "Navigation Menu",
        slug: "navigation-menu",
        description: "Primary navigation.",
        tag: "Nav",
      },
      {
        name: "Pagination",
        slug: "pagination",
        description: "Paged movement.",
        tag: "Nav",
      },
      {
        name: "Sidebar",
        slug: "sidebar",
        description: "Side navigation shell.",
        tag: "Layout",
      },
      {
        name: "Tree View",
        slug: "tree-view",
        description: "Nested navigation map.",
        tag: "Map",
      },
    ],
  },
  {
    number: "04",
    title: "Feedback",
    description: "Messages, overlays and state indicators for user feedback.",
    items: [
      {
        name: "Alert",
        slug: "alert",
        description: "Inline messages.",
        tag: "Message",
      },
      {
        name: "Dialog",
        slug: "dialog",
        description: "Focused modal flow.",
        tag: "Overlay",
      },
      {
        name: "Drawer",
        slug: "drawer",
        description: "Sliding panel.",
        tag: "Overlay",
      },
      {
        name: "Progress",
        slug: "progress",
        description: "Completion indicator.",
        tag: "State",
      },
      {
        name: "Sheet",
        slug: "sheet",
        description: "Side overlay surface.",
        tag: "Overlay",
      },
      {
        name: "Spinner",
        slug: "spinner",
        description: "Loading motion.",
        tag: "Loading",
      },
      {
        name: "Toast",
        slug: "toast",
        description: "Temporary notice.",
        tag: "Message",
      },
      {
        name: "Tooltip",
        slug: "tooltip",
        description: "Small contextual hint.",
        tag: "Hint",
      },
    ],
  },
  {
    number: "05",
    title: "Layout & Display",
    description: "Ways to organize content, media, data and page sections.",
    items: [
      {
        name: "Accordion",
        slug: "accordion",
        description: "Expandable sections.",
        tag: "Display",
      },
      {
        name: "Aspect Ratio",
        slug: "aspect-ratio",
        description: "Media proportions.",
        tag: "Media",
      },
      {
        name: "Calendar",
        slug: "calendar",
        description: "Date selection.",
        tag: "Date",
      },
      {
        name: "Date Picker",
        slug: "date-picker",
        description: "Calendar popover trigger.",
        tag: "Date",
      },
      {
        name: "Carousel",
        slug: "carousel",
        description: "Scrollable collections.",
        tag: "Display",
      },
      {
        name: "Chart",
        slug: "chart",
        description: "Data visualization.",
        tag: "Data",
      },
      {
        name: "Collapsible",
        slug: "collapsible",
        description: "Hidden content reveal.",
        tag: "Display",
      },
      {
        name: "Marquee",
        slug: "marquee",
        description: "Moving display row.",
        tag: "Motion",
      },
      {
        name: "Resizable",
        slug: "resizable",
        description: "Adjustable panels.",
        tag: "Layout",
      },
      {
        name: "Scroll Area",
        slug: "scroll-area",
        description: "Styled scroll region.",
        tag: "Layout",
      },
      {
        name: "Separator",
        slug: "separator",
        description: "Visual divider.",
        tag: "Layout",
      },
      {
        name: "Skeleton",
        slug: "skeleton",
        description: "Loading placeholder.",
        tag: "Loading",
      },
      {
        name: "Timeline",
        slug: "timeline",
        description: "Chronological display.",
        tag: "Display",
      },
    ],
  },
  {
    number: "06",
    title: "Blocks & Context",
    description: "Page blocks and provider-level pieces for app composition.",
    items: [
      {
        name: "Footer",
        slug: "footer",
        description: "Responsive footer block.",
        tag: "Block",
      },
      {
        name: "Terminal Code",
        slug: "terminal-code",
        description: "Install command block.",
        tag: "Block",
      },
      {
        name: "Provider",
        slug: "provider",
        description: "Shared context provider.",
        tag: "Context",
      },
      {
        name: "Rating",
        slug: "rating",
        description: "Score selection.",
        tag: "Input",
      },
      {
        name: "Table",
        slug: "table",
        description: "Structured rows.",
        tag: "Block",
      },
      {
        name: "Tabs",
        slug: "tabs",
        description: "Tabbed sections.",
        tag: "Block",
      },
      {
        name: "Testimonial",
        slug: "testimonial",
        description: "Social proof block.",
        tag: "Block",
      },
      {
        name: "Toggle",
        slug: "toggle",
        description: "Two-state button.",
        tag: "Control",
      },
    ],
  },
];

const featured = [
  "Command Menu",
  "Dropdown Menu",
  "Tree View",
  "Dialog",
  "Chart",
  "Toast",
];

export default function ComponentsPage() {
  const totalCount = componentGroups.reduce(
    (total, group) => total + group.items.length,
    0,
  );

  return (
    <main className="components-page">
      <section className="components-shell">
        <div className="components-geometry" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>

        <header className="components-topbar">
          <Link className="components-logo" href="/">
            <span>CY</span>
            <strong>Cyan UI</strong>
          </Link>

          <nav
            className="components-pill-nav"
            aria-label="Components navigation"
          >
            <Link href="/">Home</Link>
            <Link href="/components">Components</Link>
            <Link href="/dev/sandbox">Sandbox</Link>
            <Link href="/dev/preview">Preview</Link>
            <Link href="/dev/docs">Docs</Link>
            <ThemeToggle />
          </nav>
        </header>

        <section className="components-hero">
          <div>
            <span className="components-kicker">Component Index</span>
            <h1>
              Component Directory
              <span>built for browsing.</span>
            </h1>
            <p></p>

            <div className="components-actions">
              <Link href="/dev/docs">Read documentation</Link>
              <Link href="/">Back to home</Link>
            </div>
          </div>

          <aside className="components-index-card">
            <span>Library Status</span>
            <strong>{totalCount}</strong>
            <p>entries grouped by interface purpose.</p>

            <div>
              {featured.map((item) => (
                <small key={item}>{item}</small>
              ))}
            </div>
          </aside>
        </section>

        <section className="components-groups">
          {componentGroups.map((group) => (
            <article className="components-group" key={group.title}>
              <div className="components-group-heading">
                <span>{group.number}</span>
                <div>
                  <h2>{group.title}</h2>
                  <p>{group.description}</p>
                </div>
              </div>

              <div className="components-grid">
                {group.items.map((item) => (
                  <Link
                    className="component-card"
                    href={`/docs/component/${item.slug}`}
                    key={item.slug}
                  >
                    <div>
                      <span>{item.tag}</span>
                      <strong>{item.name}</strong>
                      <p>{item.description}</p>
                    </div>
                    <i>Open -&gt;</i>
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </section>
      </section>

      <style>{`
        .components-page {
          min-height: 100vh;
          padding: clamp(0.75rem, 2vw, 2rem);
          color: #f7f7f7;
          background:
            radial-gradient(circle at 80% 4%, rgb(255 255 255 / 8%), transparent 24rem),
            radial-gradient(circle at 16% 28%, rgb(34 211 238 / 8%), transparent 25rem),
            #050505;
        }

        .components-shell {
          position: relative;
          max-width: 1500px;
          margin: 0 auto;
          overflow: hidden;
          border: 1px solid rgb(255 255 255 / 10%);
          border-radius: clamp(1.25rem, 2.5vw, 2.2rem);
          background:
            linear-gradient(135deg, rgb(255 255 255 / 5%), transparent 24rem),
            #070707;
          box-shadow:
            0 30px 100px rgb(0 0 0 / 55%),
            inset 0 1px 0 rgb(255 255 255 / 7%);
        }

        .components-shell::before {
          position: absolute;
          inset: 0;
          content: "";
          pointer-events: none;
          background-image:
            linear-gradient(120deg, rgb(255 255 255 / 6%) 1px, transparent 1px),
            linear-gradient(30deg, rgb(255 255 255 / 4%) 1px, transparent 1px),
            radial-gradient(circle, rgb(34 211 238 / 22%) 0 1px, transparent 1.8px);
          background-size:
            120px 120px,
            120px 120px,
            42px 42px;
          opacity: 0.42;
          mask-image: linear-gradient(to bottom, black, transparent 54rem);
        }

        .components-geometry {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .components-geometry i {
          position: absolute;
          display: block;
          width: 18rem;
          height: 18rem;
          opacity: 0.42;
          background:
            linear-gradient(135deg, rgb(255 255 255 / 13%), transparent 48%),
            #151515;
          clip-path: polygon(50% 0, 100% 38%, 84% 100%, 12% 78%, 0 22%);
          filter: drop-shadow(0 28px 34px rgb(0 0 0 / 48%));
        }

        .components-geometry i:nth-child(1) { top: -5rem; left: 4%; transform: rotate(18deg); }
        .components-geometry i:nth-child(2) { top: 8rem; right: 7%; transform: rotate(-22deg) scale(1.2); }
        .components-geometry i:nth-child(3) { top: 34rem; left: -5rem; transform: rotate(42deg) scale(1.35); }
        .components-geometry i:nth-child(4) { top: 48rem; right: -3rem; transform: rotate(12deg); }
        .components-geometry i:nth-child(5) { bottom: 20rem; left: 16%; transform: rotate(-18deg) scale(0.9); }
        .components-geometry i:nth-child(6) { bottom: 30rem; right: 20%; transform: rotate(28deg) scale(0.8); }
        .components-geometry i:nth-child(7) { bottom: 4rem; left: 38%; transform: rotate(-34deg) scale(1.15); }
        .components-geometry i:nth-child(8) { bottom: -7rem; right: 4%; transform: rotate(16deg) scale(1.4); }

        .components-topbar,
        .components-hero,
        .components-groups {
          position: relative;
          z-index: 2;
        }

        .components-topbar {
          display: grid;
          min-height: 5rem;
          padding: 0 clamp(1rem, 3vw, 2.5rem);
          align-items: center;
          grid-template-columns: 1fr auto;
        }

        .components-logo,
        .components-pill-nav {
          display: inline-flex;
          align-items: center;
        }

        .components-logo {
          gap: 0.8rem;
          color: white;
          font-size: 0.95rem;
          font-weight: 560;
        }

        .components-logo span {
          display: grid;
          width: 2.35rem;
          height: 2.35rem;
          place-items: center;
          border: 1px solid rgb(255 255 255 / 12%);
          border-radius: 50%;
          color: white;
          background: #0f0f0f;
          font-size: 0.7rem;
          box-shadow: inset 0 1px 0 rgb(255 255 255 / 12%);
        }

        .components-pill-nav {
          min-height: 2.7rem;
          padding: 0.35rem;
          gap: 0.15rem;
          border: 1px solid rgb(255 255 255 / 11%);
          border-radius: 999px;
          background: rgb(255 255 255 / 5%);
        }

        .components-pill-nav a {
          display: inline-flex;
          min-height: 2rem;
          padding: 0 0.9rem;
          align-items: center;
          border-radius: 999px;
          color: rgb(255 255 255 / 66%);
          font-size: 0.82rem;
          transition: 160ms ease;
        }

        .components-pill-nav a:hover {
          color: white;
          background: rgb(255 255 255 / 8%);
        }

        .components-pill-nav button {
          margin-left: 0.25rem;
        }

        .components-hero {
          display: grid;
          min-height: 430px;
          padding: clamp(3rem, 7vw, 6rem) clamp(1.25rem, 5vw, 5rem);
          align-items: end;
          gap: 3rem;
          grid-template-columns: minmax(0, 1fr) 360px;
          border-top: 1px solid rgb(255 255 255 / 9%);
          border-bottom: 1px solid rgb(255 255 255 / 9%);
          background:
            radial-gradient(circle at 76% 12%, rgb(255 255 255 / 11%), transparent 20rem),
            radial-gradient(circle at 18% 90%, rgb(34 211 238 / 7%), transparent 24rem),
            linear-gradient(120deg, transparent, rgb(255 255 255 / 4%));
        }

        .components-kicker {
          display: inline-flex;
          min-height: 2rem;
          padding: 0 0.8rem;
          align-items: center;
          border: 1px solid rgb(34 211 238 / 38%);
          border-radius: 999px;
          color: #67e8f9;
          font-size: 0.78rem;
          font-weight: 600;
        }

        .components-hero h1 {
          max-width: 840px;
          margin-top: 1.2rem;
          font-size: clamp(3.2rem, 7vw, 6.2rem);
          line-height: 0.95;
          letter-spacing: -0.06em;
          font-weight: 500;
        }

        .components-hero h1 span {
          display: block;
          color: rgb(255 255 255 / 56%);
        }

        .components-hero p {
          max-width: 650px;
          margin-top: 1.3rem;
          color: rgb(255 255 255 / 62%);
          line-height: 1.75;
        }

        .components-actions {
          display: flex;
          margin-top: 2rem;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .components-actions a {
          display: inline-flex;
          min-height: 3rem;
          padding: 0 1.25rem;
          align-items: center;
          border-radius: 999px;
          font-size: 0.86rem;
          font-weight: 560;
        }

        .components-actions a:first-child {
          color: #0b0b0b;
          background: white;
        }

        .components-actions a:last-child {
          border: 1px solid rgb(255 255 255 / 11%);
          color: white;
          background: rgb(255 255 255 / 5%);
        }

        .components-index-card {
          padding: 1.25rem;
          border: 1px solid rgb(255 255 255 / 10%);
          border-radius: 1.2rem;
          background:
            linear-gradient(135deg, rgb(255 255 255 / 7%), transparent),
            rgb(255 255 255 / 4%);
        }

        .components-index-card > span,
        .components-index-card p {
          color: rgb(255 255 255 / 58%);
        }

        .components-index-card strong {
          display: block;
          margin-top: 0.6rem;
          color: white;
          font-size: 4rem;
          line-height: 1;
          font-weight: 500;
        }

        .components-index-card p {
          margin-top: 0.8rem;
          font-size: 0.86rem;
        }

        .components-index-card div {
          display: flex;
          margin-top: 1.2rem;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .components-index-card small {
          padding: 0.4rem 0.55rem;
          border: 1px solid rgb(255 255 255 / 10%);
          border-radius: 999px;
          color: rgb(255 255 255 / 62%);
          background: rgb(0 0 0 / 28%);
          font-size: 0.68rem;
        }

        .components-groups {
          display: grid;
        }

        .components-group {
          display: grid;
          padding: clamp(2rem, 4vw, 3.5rem) clamp(1.25rem, 4vw, 4rem);
          gap: 2rem;
          grid-template-columns: 280px minmax(0, 1fr);
          border-bottom: 1px solid rgb(255 255 255 / 8%);
        }

        .components-group:last-child {
          border-bottom: 0;
        }

        .components-group-heading {
          display: grid;
          align-content: start;
          gap: 1rem;
          grid-template-columns: 48px 1fr;
        }

        .components-group-heading > span {
          display: grid;
          width: 2.4rem;
          height: 2.4rem;
          place-items: center;
          border: 1px solid rgb(255 255 255 / 10%);
          border-radius: 50%;
          color: #67e8f9;
          font-size: 0.74rem;
          font-weight: 650;
        }

        .components-group-heading h2 {
          font-size: 1.45rem;
          font-weight: 560;
        }

        .components-group-heading p {
          margin-top: 0.55rem;
          color: rgb(255 255 255 / 58%);
          font-size: 0.88rem;
          line-height: 1.6;
        }

        .components-grid {
          display: grid;
          gap: 0.8rem;
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .component-card {
          display: flex;
          min-height: 9rem;
          padding: 1rem;
          justify-content: space-between;
          flex-direction: column;
          border: 1px solid rgb(255 255 255 / 9%);
          border-radius: 1rem;
          color: white;
          background:
            linear-gradient(135deg, rgb(255 255 255 / 6%), transparent 52%),
            #0d0d0d;
          transition:
            border-color 160ms ease,
            background 160ms ease,
            transform 160ms ease;
        }

        .component-card:hover {
          border-color: rgb(34 211 238 / 42%);
          background:
            linear-gradient(135deg, rgb(255 255 255 / 9%), transparent 52%),
            #111;
          transform: translateY(-2px);
        }

        .component-card span {
          color: #67e8f9;
          font-size: 0.68rem;
          font-weight: 650;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .component-card strong {
          display: block;
          margin-top: 0.7rem;
          font-size: 1rem;
          font-weight: 570;
        }

        .component-card p {
          margin-top: 0.45rem;
          color: rgb(255 255 255 / 58%);
          font-size: 0.78rem;
          line-height: 1.5;
        }

        .component-card i {
          margin-top: 1rem;
          color: rgb(255 255 255 / 40%);
          font-size: 0.72rem;
          font-style: normal;
        }

        @media (max-width: 1100px) {
          .components-topbar {
            grid-template-columns: 1fr;
            gap: 1rem;
            padding-top: 1.2rem;
            padding-bottom: 1.2rem;
            justify-items: center;
          }

          .components-hero {
            grid-template-columns: 1fr;
          }

          .components-index-card {
            max-width: 520px;
          }

          .components-group {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 850px) {
          .components-pill-nav {
            max-width: calc(100vw - 2rem);
            overflow-x: auto;
            justify-content: flex-start;
          }

          .components-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .components-page {
            padding: 0;
          }

          .components-shell {
            border-right: 0;
            border-left: 0;
            border-radius: 0;
          }

          .components-hero h1 {
            font-size: 3.35rem;
          }

          .components-grid {
            grid-template-columns: 1fr;
          }
        }

        .components-page {
          --cmp-page-bg: #f2f3f2;
          --cmp-shell-bg: #fbfbfa;
          --cmp-panel-bg: rgb(255 255 255 / 78%);
          --cmp-card-bg: #ffffff;
          --cmp-card-hover: #f6f7f7;
          --cmp-ink: #070707;
          --cmp-muted: rgb(7 7 7 / 64%);
          --cmp-soft: rgb(7 7 7 / 42%);
          --cmp-border: rgb(7 7 7 / 13%);
          --cmp-border-strong: rgb(7 7 7 / 19%);
          --cmp-line: rgb(7 7 7 / 9%);
          --cmp-dot: rgb(8 145 178 / 24%);
          --cmp-accent: #0891b2;
          --cmp-accent-soft: rgb(8 145 178 / 12%);
          --cmp-shadow: rgb(15 23 42 / 16%);

          color: var(--cmp-ink);
          background:
            radial-gradient(circle at 78% 5%, rgb(7 7 7 / 8%), transparent 24rem),
            radial-gradient(circle at 16% 28%, var(--cmp-accent-soft), transparent 25rem),
            var(--cmp-page-bg);
        }

        :where(html.dark, body.dark, .dark, .theme-dark, [data-theme="dark"], [data-mode="dark"]) .components-page {
          --cmp-page-bg: #050505;
          --cmp-shell-bg: #070707;
          --cmp-panel-bg: rgb(255 255 255 / 5%);
          --cmp-card-bg: #0d0d0d;
          --cmp-card-hover: #111111;
          --cmp-ink: #f7f7f7;
          --cmp-muted: rgb(255 255 255 / 62%);
          --cmp-soft: rgb(255 255 255 / 42%);
          --cmp-border: rgb(255 255 255 / 10%);
          --cmp-border-strong: rgb(255 255 255 / 16%);
          --cmp-line: rgb(255 255 255 / 6%);
          --cmp-dot: rgb(34 211 238 / 22%);
          --cmp-accent: #67e8f9;
          --cmp-accent-soft: rgb(34 211 238 / 8%);
          --cmp-shadow: rgb(0 0 0 / 55%);
        }

        :where(html.light, body.light, .light, .theme-light, [data-theme="light"], [data-mode="light"]) .components-page {
          --cmp-page-bg: #f2f3f2;
          --cmp-shell-bg: #fbfbfa;
          --cmp-panel-bg: rgb(255 255 255 / 78%);
          --cmp-card-bg: #ffffff;
          --cmp-card-hover: #f6f7f7;
          --cmp-ink: #070707;
          --cmp-muted: rgb(7 7 7 / 64%);
          --cmp-soft: rgb(7 7 7 / 42%);
          --cmp-border: rgb(7 7 7 / 13%);
          --cmp-border-strong: rgb(7 7 7 / 19%);
          --cmp-line: rgb(7 7 7 / 9%);
          --cmp-dot: rgb(8 145 178 / 24%);
          --cmp-accent: #0891b2;
          --cmp-accent-soft: rgb(8 145 178 / 12%);
          --cmp-shadow: rgb(15 23 42 / 16%);
        }

        .components-shell {
          border-color: var(--cmp-border);
          background:
            linear-gradient(135deg, color-mix(in srgb, var(--cmp-ink) 5%, transparent), transparent 24rem),
            var(--cmp-shell-bg);
          box-shadow:
            0 30px 100px var(--cmp-shadow),
            inset 0 1px 0 color-mix(in srgb, var(--cmp-ink) 7%, transparent);
        }

        .components-shell::before {
          background-image:
            linear-gradient(120deg, var(--cmp-line) 1px, transparent 1px),
            linear-gradient(30deg, color-mix(in srgb, var(--cmp-line) 70%, transparent) 1px, transparent 1px),
            radial-gradient(circle, var(--cmp-dot) 0 1px, transparent 1.8px);
        }

        .components-geometry i {
          background:
            linear-gradient(135deg, color-mix(in srgb, var(--cmp-ink) 13%, transparent), transparent 48%),
            color-mix(in srgb, var(--cmp-shell-bg) 78%, var(--cmp-ink) 22%);
          filter: drop-shadow(0 28px 34px color-mix(in srgb, var(--cmp-shadow) 70%, transparent));
        }

        .components-logo,
        .components-hero h1,
        .components-actions a:last-child,
        .component-card,
        .components-group-heading h2 {
          color: var(--cmp-ink);
        }

        .components-logo span {
          border-color: var(--cmp-border);
          color: var(--cmp-ink);
          background: var(--cmp-panel-bg);
          box-shadow: inset 0 1px 0 color-mix(in srgb, var(--cmp-ink) 10%, transparent);
        }

        .components-pill-nav {
          border-color: var(--cmp-border);
          background: var(--cmp-panel-bg);
        }

        .components-pill-nav a {
          color: var(--cmp-muted);
        }

        .components-pill-nav a:hover {
          color: var(--cmp-ink);
          background: color-mix(in srgb, var(--cmp-ink) 8%, transparent);
        }

        .components-hero {
          border-color: var(--cmp-border);
          background:
            radial-gradient(circle at 76% 12%, color-mix(in srgb, var(--cmp-ink) 11%, transparent), transparent 20rem),
            radial-gradient(circle at 18% 90%, var(--cmp-accent-soft), transparent 24rem),
            linear-gradient(120deg, transparent, color-mix(in srgb, var(--cmp-ink) 4%, transparent));
        }

        .components-kicker,
        .components-group-heading > span,
        .component-card span {
          color: var(--cmp-accent);
        }

        .components-kicker {
          border-color: color-mix(in srgb, var(--cmp-accent) 42%, transparent);
          background: color-mix(in srgb, var(--cmp-accent) 7%, transparent);
        }

        .components-hero h1 span,
        .components-hero p,
        .components-index-card > span,
        .components-index-card p,
        .components-group-heading p,
        .component-card p {
          color: var(--cmp-muted);
        }

        .components-actions a:first-child {
          color: var(--cmp-shell-bg);
          background: var(--cmp-ink);
        }

        .components-actions a:last-child,
        .components-index-card,
        .components-index-card small,
        .component-card,
        .components-group-heading > span {
          border-color: var(--cmp-border);
          background: var(--cmp-panel-bg);
        }

        .components-index-card strong {
          color: var(--cmp-ink);
        }

        .components-index-card small,
        .component-card i {
          color: var(--cmp-soft);
        }

        .components-group {
          border-color: var(--cmp-border);
        }

        .component-card {
          background:
            linear-gradient(135deg, color-mix(in srgb, var(--cmp-ink) 6%, transparent), transparent 52%),
            var(--cmp-card-bg);
        }

        .component-card:hover {
          border-color: color-mix(in srgb, var(--cmp-accent) 45%, transparent);
          background:
            linear-gradient(135deg, color-mix(in srgb, var(--cmp-accent) 10%, transparent), transparent 52%),
            var(--cmp-card-hover);
        }

        @media (prefers-reduced-motion: reduce) {
          .component-card:hover {
            transform: none;
          }
        }
      `}</style>
    </main>
  );
}
