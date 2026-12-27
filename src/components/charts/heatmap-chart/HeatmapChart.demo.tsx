"use client";

import { HeatmapChart } from "./HeatmapChart";

// Deterministic 7x52 full-year GitHub-style contribution matrix
const yearMatrix: number[][] = Array.from({ length: 7 }, (_, r) =>
  Array.from({ length: 52 }, (_, c) => {
    const seed = (r * 37 + c * 17 + r * c * 3) % 19;
    return seed < 5 ? 0 : seed % 10;
  }),
);

export function Playground({ values }: { values: Record<string, string> }) {
  const cellRadius = Number(values.cellRadius ?? "3");
  const showLegend = values.showLegend !== "false";
  const accentColor = values.accentColor || "#22c55e";

  return (
    <div className="w-full max-w-2xl mx-auto">
      <HeatmapChart
        data={yearMatrix}
        cellRadius={Number.isFinite(cellRadius) ? cellRadius : 3}
        showLegend={showLegend}
        accentColor={accentColor}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <HeatmapChart data={yearMatrix} />
    </div>
  );
}
