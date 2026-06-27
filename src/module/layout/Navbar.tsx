"use client";

import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";

// ── Icons ────────────────────────────────────────────────────────────────────

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

// ── Nav link ─────────────────────────────────────────────────────────────────

function NavLink({
  href,
  children,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex tracking-wider items-center gap-1.5 text-sm font-extralight transition-colors duration-150 px-1 py-0.5"
      style={{ color: "var(--color-fg-muted)" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-fg)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.color =
          "var(--color-fg-muted)";
      }}
    >
      {icon && <span className="opacity-80">{icon}</span>}
      {children}
    </Link>
  );
}

// ── Navbar ───────────────────────────────────────────────────────────────────

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 h-18 flex items-center transition-colors duration-200"
      style={{
        background: "color-mix(in srgb, var(--color-canvas) 85%, transparent)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      <div className="w-full max-w-screen-xl mx-auto px-5 flex items-center gap-6">
        {/* ── Brand ──────────────────────────────────────────── */}
        <Link
          href="/"
          className="flex items-center gap-2.5 flex-shrink-0 group"
        >
          <span
            className="text-sm font-medium tracking-tight transition-colors"
            style={{ color: "var(--color-fg)" }}
          >
            Cyan UI
          </span>
        </Link>

        {/* ── Divider ────────────────────────────────────────── */}
        <div
          className="h-5 w-px flex-shrink-0"
          style={{ background: "var(--color-border)" }}
        />

        {/* ── Nav links ──────────────────────────────────────── */}
        <nav className="flex items-center gap-4 ">
          <NavLink href="/components">Components</NavLink>
          <NavLink href="/docs/introduction">Docs</NavLink>
          <NavLink href="https://github.com" icon={<GithubIcon />}>
            Github
          </NavLink>
        </nav>

        {/* ── Spacer ─────────────────────────────────────────── */}
        <div className="flex-1" />

        {/* ── Right actions ──────────────────────────────────── */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="w-8 h-8 rounded-md flex items-center justify-center transition-colors duration-150"
            style={{
              color: "var(--color-fg-muted)",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "var(--color-subtle)";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--color-fg)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
              (e.currentTarget as HTMLButtonElement).style.color =
                "var(--color-fg-muted)";
            }}
          >
            {isDark ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
