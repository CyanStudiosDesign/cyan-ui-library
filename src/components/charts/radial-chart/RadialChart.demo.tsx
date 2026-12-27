"use client";

import { RadialChart, type RadialChartItem } from "./RadialChart";

const sampleData: RadialChartItem[] = [
  { label: "Move", value: 84, color: "#ef4444" },
  { label: "Exercise", value: 68, color: "#22c55e" },
  { label: "Stand", value: 92, color: "#38bdf8" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (values.variant || "multi") as "multi" | "single";
  const roundedCaps = values.roundedCaps !== "false";
  const showCenter = values.showCenter !== "false";
  const showLegend = values.showLegend !== "false";

  return (
    <RadialChart
      data={sampleData}
      variant={variant}
      roundedCaps={roundedCaps}
      showCenter={showCenter}
      showLegend={showLegend}
    />
  );
}

export function DefaultPreview() {
  return <RadialChart data={sampleData} />;
}
