"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function BlogShareButton({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
    } catch {
      // Fallback to clipboard copy
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      title={copied ? "Link copied" : "Share article"}
      aria-label={copied ? "Link copied" : "Share article"}
      className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors hover:border-fg/30 hover:text-fg"
    >
      {copied ? (
        <Check className="h-4 w-4 text-emerald-400" />
      ) : (
        <Share2 className="h-4 w-4" />
      )}
    </button>
  );
}
