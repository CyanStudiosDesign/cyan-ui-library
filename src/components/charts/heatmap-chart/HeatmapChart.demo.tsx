"use client";

import { HeatmapChart } from "./HeatmapChart";

// Deterministic 7x52 full-year GitHub-style contribution matrix
const yearMatrix: number[][] = Array.from({ length: 7 }, (_, r) =>
  Array.from({ length: 52 }, (_, c) => {
    const seed = (r * 37 + c * 17 + r * c * 3) % 19;
    return seed < 5 ? 0 : seed % 10;
  })
);

// Compact 7x12 matrix shown only on single-column (< md) screens
const compactMatrix: number[][] = yearMatrix.map((row) => row.slice(0, 12));
const compactCols = ["Jan", "Feb", "Mar"];

export function Playground({ values }: { values: Record<string, string> }) {
  const cellRadius = Number(values.cellRadius ?? "3");
  const showLegend = values.showLegend !== "false";
  const accentColor = values.accentColor || "#22c55e";
  const resolvedRadius = Number.isFinite(cellRadius) ? cellRadius : 3;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="block md:hidden">
        <HeatmapChart
          data={compactMatrix}
          colLabels={compactCols}
          cellRadius={resolvedRadius}
          showLegend={showLegend}
          accentColor={accentColor}
        />
      </div>
      <div className="hidden md:block">
        <HeatmapChart
          data={yearMatrix}
          cellRadius={resolvedRadius}
          showLegend={showLegend}
          accentColor={accentColor}
        />
      </div>
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="block md:hidden">
        <HeatmapChart data={compactMatrix} colLabels={compactCols} />
      </div>
      <div className="hidden md:block">
        <HeatmapChart data={yearMatrix} />
      </div>
    </div>
  );
}
