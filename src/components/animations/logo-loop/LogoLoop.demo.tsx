"use client";

import { Boxes, Code2, Cpu, Layers, Server, Sparkles } from "lucide-react";
import { LogoLoop, type LogoItem } from "./LogoLoop";

const DEMO_LOGOS: LogoItem[] = [
  { node: <Sparkles className="h-[1em] w-[1em]" />, title: "Cyan UI", hoverColor: "#38bdf8" },
  { node: <Server className="h-[1em] w-[1em]" />, title: "Harbour", hoverColor: "#a855f7" },
  { node: <Code2 className="h-[1em] w-[1em]" />, title: "Harbour SDK", hoverColor: "#22c55e" },
  { node: <Boxes className="h-[1em] w-[1em]" />, title: "Blocks", hoverColor: "#f97316" },
  { node: <Layers className="h-[1em] w-[1em]" />, title: "UI Kits", hoverColor: "#ec4899" },
  { node: <Cpu className="h-[1em] w-[1em]" />, title: "Cyan CLI", hoverColor: "#eab308" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const layout = (values.layout || "line") as "line" | "wave" | "arc" | "orbit";
  const direction = (values.direction || "left") as "left" | "right" | "up" | "down";
  const speed = Number(values.speed ?? "100");
  const bend = Number(values.bend ?? "0.5");
  const focus = Number(values.focus ?? "0");
  const magnify = Number(values.magnify ?? "0.3");
  const labels = (values.labels || "inline") as "none" | "inline" | "below" | "hover";
  const pauseOnHover = values.pauseOnHover !== "false";
  const fadeOut = values.fadeOut !== "false";
  const draggable = values.draggable !== "false";

  const isVertical = direction === "up" || direction === "down";

  return (
    <div
      className={
        isVertical
          ? "flex h-[320px] w-full min-w-0 items-center justify-center overflow-hidden"
          : "w-full min-w-0 overflow-hidden py-6"
      }
    >
      <LogoLoop
        logos={DEMO_LOGOS}
        layout={layout}
        direction={direction}
        speed={Number.isFinite(speed) ? speed : 100}
        bend={Number.isFinite(bend) ? bend : 0.5}
        focus={Number.isFinite(focus) ? focus : 0}
        magnify={Number.isFinite(magnify) ? magnify : 0.3}
        labels={labels}
        pauseOnHover={pauseOnHover}
        fadeOut={fadeOut}
        draggable={draggable}
        logoHeight={24}
        gap={36}
        className="text-fg"
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="w-full min-w-0 overflow-hidden py-4">
      <LogoLoop
        logos={DEMO_LOGOS}
        speed={90}
        labels="inline"
        magnify={0.25}
        logoHeight={22}
        gap={32}
        className="text-fg"
      />
    </div>
  );
}
