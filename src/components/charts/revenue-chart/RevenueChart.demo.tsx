"use client";

import { RevenueChart, type RevenuePoint } from "./RevenueChart";

const revenueData: RevenuePoint[] = [
  { label: "01", value: 2840 },
  { label: "02", value: 3620 },
  { label: "03", value: 5190 },
  { label: "04", value: 4410 },
  { label: "05", value: 4890 },
  { label: "06", value: 4920 },
  { label: "07", value: 3810 },
  { label: "08", value: 2454 },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (values.variant || "equalizer") as
    | "equalizer"
    | "pill"
    | "segmented"
    | "stacked";
  const accentColor = values.accentColor || "#22c55e";

  return (
    <RevenueChart
      data={revenueData}
      variant={variant}
      accentColor={accentColor}
    />
  );
}

export function DefaultPreview() {
  return <RevenueChart data={revenueData} />;
}

export function StackedPreview() {
  return <RevenueChart data={revenueData} variant="stacked" />;
}
