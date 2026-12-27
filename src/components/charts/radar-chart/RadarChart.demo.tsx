"use client";

import { RadarChart } from "./RadarChart";

const axes = ["Speed", "Motion", "Sound", "Optics", "DX", "A11y"];
const series = [
  { name: "Cyan UI", values: [92, 95, 90, 94, 88, 91], color: "#38bdf8" },
  { name: "Baseline", values: [68, 54, 40, 50, 72, 76], color: "#a855f7" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const showDots = values.showDots !== "false";
  const gridRings = Number(values.gridRings ?? "4");
  const fillOpacity = Number(values.fillOpacity ?? "0.25");

  return (
    <RadarChart
      axes={axes}
      series={series}
      showDots={showDots}
      gridRings={Number.isFinite(gridRings) ? gridRings : 4}
      fillOpacity={Number.isFinite(fillOpacity) ? fillOpacity : 0.25}
    />
  );
}

export function DefaultPreview() {
  return <RadarChart axes={axes} series={series} />;
}
