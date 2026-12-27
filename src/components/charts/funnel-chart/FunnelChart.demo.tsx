"use client";

import { FunnelChart, type FunnelStage } from "./FunnelChart";

const sampleStages: FunnelStage[] = [
  { label: "Visitors", value: 12400 },
  { label: "Signups", value: 5820 },
  { label: "Activated", value: 3140 },
  { label: "Paid", value: 1290 },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const accentColor = values.accentColor || "#8b5cf6";
  const showConversion = values.showConversion !== "false";

  return (
    <FunnelChart
      data={sampleStages}
      accentColor={accentColor}
      showConversion={showConversion}
    />
  );
}

export function DefaultPreview() {
  return <FunnelChart data={sampleStages} />;
}
