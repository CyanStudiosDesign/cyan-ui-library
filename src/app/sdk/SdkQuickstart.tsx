"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

const installCommand = "npm install @cyanstudios/sdk";
const audiences = [
  { id: "humans", label: "For humans" },
  { id: "agents", label: "For agents" },
] as const;

export default function SdkQuickstart() {
  const [audience, setAudience] =
    useState<(typeof audiences)[number]["id"]>("humans");
  const [notice, setNotice] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setNotice("copied");
    } catch {
      setNotice("error");
    }
  }

  return (
    <div className="mx-auto mt-6 w-full max-w-[536px]">
      <div
        className="inline-flex gap-[3px] rounded-[9px] border border-border p-[3px]"
        role="group"
        aria-label="SDK setup instructions"
      >
        {audiences.map(({ id, label }) => {
          const active = audience === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setAudience(id);
                setNotice("idle");
              }}
              className={cn(
                "min-h-[34px] cursor-pointer rounded-[6px] px-3 py-1.5 text-[0.84rem] transition-colors",
                active
                  ? "bg-subtle text-fg"
                  : "text-fg-muted hover:text-fg"
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div>
        <div
          className="mx-auto mt-3 inline-flex h-[50px] w-auto max-w-full items-center justify-center gap-3 rounded-full border border-border bg-surface px-4"
          data-audience={audience}
        >
          {audience === "humans" ? (
            <>
              <span
                className="font-mono text-sm text-fg-muted select-none"
                aria-hidden="true"
              >
                $
              </span>
              <code className="whitespace-nowrap font-mono text-xs text-fg sm:text-sm">
                {installCommand}
              </code>
              <button
                aria-label="Copy install command"
                title={notice === "copied" ? "Copied" : "Copy install command"}
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-fg transition-colors hover:text-link"
                type="button"
                onClick={copy}
              >
                {notice === "copied" ? (
                  <Check className="size-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="size-4" aria-hidden="true" />
                )}
              </button>
            </>
          ) : (
            <span className="px-2 text-sm whitespace-nowrap text-fg-muted">
              MCP coming soon
            </span>
          )}
        </div>

        <span
          role="status"
          className={
            notice === "error"
              ? "mt-1.5 block text-xs text-fg-muted"
              : "sr-only"
          }
        >
          {notice === "copied"
            ? "Install command copied."
            : notice === "error"
              ? "Select and copy the command manually."
              : ""}
        </span>
      </div>
    </div>
  );
}
