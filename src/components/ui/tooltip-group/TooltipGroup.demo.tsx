"use client";

import { Bold, Italic, Underline, AlignLeft, AlignCenter } from "lucide-react";
import { TooltipGroup, TooltipGroupItem } from "./TooltipGroup";

export function Playground({ values }: { values: Record<string, string> }) {
  const position = (values.position || "top") as "top" | "bottom" | "left" | "right";
  const sway = values.sway !== "false";
  const gap = Number(values.gap ?? "10");

  return (
    <div className="flex justify-center p-10">
      <TooltipGroup
        position={position}
        sway={sway}
        gap={Number.isFinite(gap) ? gap : 10}
        className="gap-1.5 rounded-xl border border-border bg-surface p-1.5 shadow-sm"
      >
        <TooltipGroupItem tooltipText="Bold">
          <button
            type="button"
            className="p-2 rounded-lg text-fg-muted hover:bg-subtle hover:text-fg transition-colors"
          >
            <Bold className="w-4 h-4" />
          </button>
        </TooltipGroupItem>
        <TooltipGroupItem tooltipText="Italic">
          <button
            type="button"
            className="p-2 rounded-lg text-fg-muted hover:bg-subtle hover:text-fg transition-colors"
          >
            <Italic className="w-4 h-4" />
          </button>
        </TooltipGroupItem>
        <TooltipGroupItem tooltipText="Underline">
          <button
            type="button"
            className="p-2 rounded-lg text-fg-muted hover:bg-subtle hover:text-fg transition-colors"
          >
            <Underline className="w-4 h-4" />
          </button>
        </TooltipGroupItem>
        <TooltipGroupItem tooltipText="Align Left">
          <button
            type="button"
            className="p-2 rounded-lg text-fg-muted hover:bg-subtle hover:text-fg transition-colors"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
        </TooltipGroupItem>
        <TooltipGroupItem tooltipText="Align Center">
          <button
            type="button"
            className="p-2 rounded-lg text-fg-muted hover:bg-subtle hover:text-fg transition-colors"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
        </TooltipGroupItem>
      </TooltipGroup>
    </div>
  );
}

export function DefaultPreview() {
  return <Playground values={{ position: "top", sway: "true", gap: "10" }} />;
}
