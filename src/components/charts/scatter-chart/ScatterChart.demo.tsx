"use client";

import { ScatterChart, type ScatterSeries } from "./ScatterChart";

const sampleSeries: ScatterSeries[] = [
  {
    name: "Pro Plan",
    color: "#38bdf8",
    points: [
      { x: 18, y: 42, label: "Cohort A" },
      { x: 34, y: 61, label: "Cohort B" },
      { x: 48, y: 58, label: "Cohort C" },
      { x: 66, y: 79, label: "Cohort D" },
      { x: 82, y: 91, label: "Cohort E" },
      { x: 92, y: 88, label: "Cohort F" },
    ],
  },
  {
    name: "Free Tier",
    color: "#a855f7",
    points: [
      { x: 12, y: 24, label: "Cohort A" },
      { x: 26, y: 38, label: "Cohort B" },
      { x: 42, y: 35, label: "Cohort C" },
      { x: 54, y: 52, label: "Cohort D" },
      { x: 71, y: 64, label: "Cohort E" },
    ],
  },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const showGrid = values.showGrid !== "false";
  const dotSize = Number(values.dotSize ?? "5");

  return (
    <ScatterChart
      series={sampleSeries}
      showGrid={showGrid}
      dotSize={Number.isFinite(dotSize) ? dotSize : 5}
    />
  );
}

export function DefaultPreview() {
  return <ScatterChart series={sampleSeries} />;
}
