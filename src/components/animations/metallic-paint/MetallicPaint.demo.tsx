"use client";

import { MetallicPaint } from "./MetallicPaint";

export function Playground({ values }: { values: Record<string, string> }) {
  const label = values.label ?? "CYAN";
  const speed = values.speed ? Number(values.speed) : 0.6;
  const patternScale = values.patternScale ? Number(values.patternScale) : 2.4;
  const liquid = values.liquid ? Number(values.liquid) : 0.35;

  return (
    <div className="flex min-h-[280px] items-center justify-center">
      <MetallicPaint
        label={label}
        speed={speed}
        patternScale={patternScale}
        liquid={liquid}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex min-h-[260px] items-center justify-center">
      <MetallicPaint label="CYAN" />
    </div>
  );
}
