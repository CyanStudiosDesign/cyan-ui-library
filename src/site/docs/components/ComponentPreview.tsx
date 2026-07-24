"use client";

import { Suspense } from "react";
import { previewMap } from "@/registry/previews";
import { cn } from "@/lib/cn";

interface ComponentPreviewProps {
  previewKey: string;
  className?: string;
}

export function ComponentPreview({
  previewKey,
  className,
}: ComponentPreviewProps) {
  const Preview = previewMap[previewKey];

  if (!Preview) {
    return (
      <div
        className={cn(
          "flex min-h-72 items-center justify-center rounded-lg border border-border bg-surface",
          className,
        )}
      >
        <p className="text-sm text-fg-muted">
          Preview not available: {previewKey}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex min-h-72 items-center justify-center rounded-lg border border-border bg-canvas p-8",
        className,
      )}
    >
      <Suspense fallback={<PreviewLoading />}>
        <Preview />
      </Suspense>
    </div>
  );
}

function PreviewLoading() {
  return (
    <div
      role="status"
      className="flex min-h-32 w-full animate-pulse items-center justify-center text-sm text-fg-muted"
    >
      Loading preview…
    </div>
  );
}
