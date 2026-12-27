"use client";

import Resizable from "./Resizable";

export { ResizableVariantsPreview, ResizableNestedPreview } from "@/registry/previews/resizable/ResizablePreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const direction = (values.direction === "vertical" ? "vertical" : "horizontal") as
    | "horizontal"
    | "vertical";
  const defaultLeftWidth = Number(values.defaultLeftWidth ?? "50");
  const snapThreshold = Number(values.snapThreshold ?? "8");
  const showHandle = values.showHandle !== "false";

  return (
    <div className="w-full">
      <Resizable
        direction={direction}
        defaultLeftWidth={Number.isFinite(defaultLeftWidth) ? defaultLeftWidth : 50}
        snapThreshold={Number.isFinite(snapThreshold) ? snapThreshold : 8}
        showHandle={showHandle}
        className="h-64 border border-border rounded-xl overflow-hidden bg-canvas"
        leftPanel={
          <div className="flex h-full w-full items-center justify-center bg-surface text-xs font-mono text-fg-muted">
            Panel A
          </div>
        }
        rightPanel={
          <div className="flex h-full w-full items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">
            Panel B
          </div>
        }
      />
    </div>
  );
}
