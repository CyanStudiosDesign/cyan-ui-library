"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
  maxHeight?: string;
}

export function CodeBlock({
  code,
  language = "tsx",
  className,
  maxHeight = "max-h-96",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);

    window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-surface",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <span className="font-mono text-xs text-fg-muted">{language}</span>

        <button
          type="button"
          onClick={copyCode}
          className="focus-ring-visible rounded-md p-2 text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
          aria-label="Copy code"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        </button>
      </div>

      <pre className={`no-scrollbar ${maxHeight} overflow-auto p-4`}>
        <code className="font-mono text-sm leading-normal text-fg">{code}</code>
      </pre>
    </div>
  );
}
