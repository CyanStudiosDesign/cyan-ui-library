"use client";

import { HeatmapChart } from "./HeatmapChart";

// Deterministic 7x5 single-month contribution matrix
const monthMatrix: number[][] = Array.from({ length: 7 }, (_, r) =>
  Array.from({ length: 5 }, (_, c) => {
    const seed = (r * 37 + c * 17 + r * c * 3) % 19;
    return seed < 5 ? 0 : seed % 10;
  })
);

const MONTH_COLS = ["W1", "W2", "W3", "W4", "W5"];

export function Playground({ values }: { values: Record<string, string> }) {
  const cellRadius = Number(values.cellRadius ?? "3");
  const showLegend = values.showLegend !== "false";
  const accentColor = values.accentColor || "#22c55e";

  return (
    <div className="mx-auto w-full max-w-xs">
      <HeatmapChart
        data={monthMatrix}
        colLabels={MONTH_COLS}
        cellRadius={Number.isFinite(cellRadius) ? cellRadius : 3}
        showLegend={showLegend}
        accentColor={accentColor}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="mx-auto w-full max-w-xs">
      <HeatmapChart data={monthMatrix} colLabels={MONTH_COLS} />
    </div>
  );
}
