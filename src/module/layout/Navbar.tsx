"use client";

import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";

function CyanMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="h-8 w-8 shrink-0"
      fill="none"
    >
      <path
        d="M3 3h9v7H8v4H3V3Zm17 0h9v11h-5v4h-9v-7h5V3ZM3 22h5v-4h9v7h-5v4H3v-7Zm17 0h4v-4h5v11h-9v-7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.185 6.839 9.504.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.2 22 16.447 22 12.021 22 6.484 17.523 2 12 2Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

const navigation = [
  { label: "Documentation", href: "/docs/introduction" },
  { label: "Components", href: "/components" },
];

const navLinkClass =
  "inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-normal text-white/75 transition-colors duration-200 hover:text-white";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-20 border-white/[0.06] bg-[#07090b]/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-full w-full max-w-[1600px] items-center px-5 sm:px-8 lg:px-12 xl:px-16">
          <Link
            href="/"
            aria-label="Cyan UI home"
            className="flex shrink-0 items-center gap-2 text-white transition-opacity hover:opacity-80"
          >
            <CyanMark />
            <span className="text-[21px] font-bold tracking-[-0.04em]">
              Cyan UI
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center lg:ml-16 lg:flex lg:gap-9 xl:ml-24 xl:gap-11"
          >
            {navigation.map((item) => (
              <Link key={item.label} href={item.href} className={navLinkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-5 lg:flex">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/40 hover:bg-white/[0.06] hover:text-white"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>

            <a
              href="https://github.com"
              className="inline-flex items-center gap-2 text-[15px] text-white/80 transition-colors hover:text-white"
            >
              <GithubIcon />
              <span>Star Us</span>
            </a>

            <Link
              href="/#sign-in"
              className="hidden h-11 items-center rounded-full border border-white/20 px-6 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/40 hover:bg-white/[0.06] xl:inline-flex"
            >
              Sign in
            </Link>
            <Link
              href="/docs/installation"
              className="inline-flex h-11 items-center rounded-full border border-white/20 px-6 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/40 hover:bg-white/[0.06]"
            >
              Sign up
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:bg-white/[0.06] hover:text-white"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>

            <details className="group relative">
              <summary
                aria-label="Open navigation menu"
                className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-white/20 text-white/85 transition hover:bg-white/[0.06] [&::-webkit-details-marker]:hidden"
              >
                <MenuIcon />
              </summary>

              <div className="absolute right-0 top-14 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f12]/98 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl">
                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {navigation.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="rounded-xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/[0.06] hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="my-2 h-px bg-white/10" />
                  <a
                    href="https://github.com"
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/[0.06] hover:text-white"
                  >
                    <GithubIcon />
                    Star Us
                  </a>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <Link
                      href="/#sign-in"
                      className="rounded-full border border-white/20 px-3 py-2.5 text-center text-[11px] font-semibold uppercase tracking-wide"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/docs/installation"
                      className="rounded-full border border-white/20 px-3 py-2.5 text-center text-[11px] font-semibold uppercase tracking-wide"
                    >
                      Sign up
                    </Link>
                  </div>
                </nav>
              </div>
            </details>
          </div>
        </div>
      </header>
  );
}
