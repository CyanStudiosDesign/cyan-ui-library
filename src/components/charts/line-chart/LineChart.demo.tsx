"use client";

import { LineChart } from "./LineChart";

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const series = [
  { name: "Desktop", data: [186, 240, 215, 305, 280, 360], color: "#38bdf8" },
  { name: "Mobile", data: [90, 130, 165, 190, 235, 290], color: "#a855f7" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const curved = values.curved !== "false";
  const showDots = values.showDots !== "false";
  const showGrid = values.showGrid !== "false";

  return (
    <LineChart
      labels={labels}
      series={series}
      curved={curved}
      showDots={showDots}
      showGrid={showGrid}
    />
  );
}

export function DefaultPreview() {
  return <LineChart labels={labels} series={series} />;
}
