"use client";

import { IosAreaChart, type IosAreaChartPoint } from "./IosAreaChart";

const sampleData: IosAreaChartPoint[] = [
  { label: "9AM", value: 142.4 },
  { label: "10AM", value: 145.1 },
  { label: "11AM", value: 143.8 },
  { label: "12PM", value: 148.6 },
  { label: "1PM", value: 147.9 },
  { label: "2PM", value: 151.3 },
  { label: "3PM", value: 154.8 },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const accentColor = values.accentColor || "#22c55e";
  const curved = values.curved !== "false";
  const showDots = values.showDots === "true";

  return (
    <IosAreaChart
      data={sampleData}
      accentColor={accentColor}
      curved={curved}
      showDots={showDots}
    />
  );
}

export function DefaultPreview() {
  return <IosAreaChart data={sampleData} />;
}
