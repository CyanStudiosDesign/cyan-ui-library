"use client";

import Marquee from "./Marquee";

export { MarqueeDefaultPreview as MarqueeVariantsPreview } from "@/registry/previews/marquee/MarqueePreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const speed = Number(values.speed ?? "1.5");
  const gap = Number(values.gap ?? "48");
  const direction = (values.direction === "right" ? "right" : "left") as "left" | "right";
  const pauseOnHover = values.pauseOnHover === "true";

  return (
    <div className="w-full">
      <Marquee
        speed={Number.isFinite(speed) ? speed : 1.5}
        gap={Number.isFinite(gap) ? gap : 48}
        direction={direction}
        pauseOnHover={pauseOnHover}
        className="border-y border-border bg-surface py-3"
      >
        <span className="text-lg font-semibold tracking-wider text-fg uppercase">
          Infinite Scrolling Strip
        </span>
        <span className="text-lg text-fg-muted">✦</span>
      </Marquee>
    </div>
  );
}
