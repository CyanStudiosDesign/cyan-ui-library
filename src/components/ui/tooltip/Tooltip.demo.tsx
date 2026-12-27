"use client";

import Tooltip from "./tooltip";

export { TooltipVariantsPreview } from "@/registry/previews/tooltip/ToolTipPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const position = (values.position || "top") as "top" | "bottom" | "left" | "right";
  const duration = Number(values.duration ?? "200") as 75 | 100 | 150 | 200 | 300 | 500;
  const tooltipText = values.tooltipText || "Add to workspace library";

  return (
    <div className="flex justify-center p-8">
      <Tooltip
        tooltipText={tooltipText}
        position={position}
        duration={duration}
      >
        <button
          type="button"
          className="px-4 py-2 bg-primary text-fg-inverse rounded-md text-sm font-medium shadow-sm hover:opacity-90 transition-opacity"
        >
          Hover Over Me
        </button>
      </Tooltip>
    </div>
  );
}
