"use client";

import { useState } from "react";

const COMMANDS = {
  cyan: {
    npx: "npm install -g cyan-ui-library@latest",
    yarn: "yarn dlx shadcn@latest add @react-bits/Aurora-TS-TW",
    pnpm: "pnpm dlx shadcn@latest add @react-bits/Aurora-TS-TW",
    bun: "bunx shadcn@latest add @react-bits/Aurora-TS-TW",
  },
  npx: {
    npx: "npx cyan-ui-library init",
    yarn: "yarn dlx jsrepo add @react-bits/Aurora-TS-TW",
    pnpm: "pnpm dlx jsrepo add @react-bits/Aurora-TS-TW",
    bun: "bunx jsrepo add @react-bits/Aurora-TS-TW",
  },
} as const;

type ActiveTab = keyof typeof COMMANDS;
type PackageManager = keyof (typeof COMMANDS)["cyan"];

const PACKAGE_MANAGERS: PackageManager[] = ["npx", "yarn", "pnpm", "bun"];

export default function GetStarted() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("cyan");
  const [packageManager, setPackageManager] = useState<PackageManager>("npx");
  const [pmDropdownOpen, setPmDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const command = COMMANDS[activeTab][packageManager];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4">
      {/* Heading */}
      <h2 className="text-fg text-4xl sm:text-5xl font-semibold tracking-tight mb-10 text-center">
        Get started in seconds
      </h2>

      {/* Card */}
      <div className="w-full max-w-2xl rounded-xl border border-(--color-border) bg-(--color-surface)/30 overflow-visible">
        {/* Tab bar */}
        <div className="flex items-center justify-between px-5 pt-1 border-b border-(--color-border)">
          <div className="flex gap-1">
            {(["cyan", "npx"] as ActiveTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-3 py-3 text-sm font-medium transition-colors duration-150 ${
                  activeTab === tab
                    ? "text-fg"
                    : "text-fg-subtle hover:text-fg-muted"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-fg rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Package manager dropdown */}
          <div className="relative">
            <button
              onClick={() => setPmDropdownOpen((o) => !o)}
              className="flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg border border-(--color-border) rounded-md px-3 py-1.5 bg-(--color-subtle)/30 hover:bg-(--color-subtle) transition-colors duration-150"
            >
              {packageManager}
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  pmDropdownOpen ? "rotate-180" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {pmDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-28 rounded-lg border border-(--color-border) bg-(--color-surface) shadow-xl z-50 py-1 overflow-hidden">
                {PACKAGE_MANAGERS.map((pm) => (
                  <button
                    key={pm}
                    onClick={() => {
                      setPackageManager(pm);
                      setPmDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 text-sm transition-colors duration-100 ${
                      packageManager === pm
                        ? "text-fg bg-(--color-subtle)"
                        : "text-fg-subtle hover:text-fg hover:bg-(--color-subtle)/50"
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Command line */}
        <div className="flex items-center justify-between px-5 py-5">
          <code className="text-fg text-sm font-mono tracking-tight">
            <span className="text-fg-subtle mr-2">~</span>
            {command}
          </code>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="ml-4 flex-shrink-0 p-1.5 rounded-md text-fg-subtle hover:text-fg hover:bg-(--color-subtle) border border-(--color-border) transition-all duration-150"
            aria-label="Copy command"
          >
            {copied ? (
              /* Checkmark icon */
              <svg
                className="w-4 h-4 text-(--color-success)"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              /* Copy icon */
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Subtext */}
      <p className="mt-5 text-sm text-fg-subtle text-center">
        Works with any React project. Components are copied into your codebase.
      </p>
    </section>
  );
}
