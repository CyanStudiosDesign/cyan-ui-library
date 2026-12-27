"use client";

import { IosBarChart, type IosBarChartItem } from "./IosBarChart";

const weeklyData: IosBarChartItem[] = [
  { label: "M", value: 45, secondary: 32 },
  { label: "T", value: 72, secondary: 54 },
  { label: "W", value: 58, secondary: 49 },
  { label: "T", value: 94, secondary: 76 },
  { label: "F", value: 64, secondary: 58 },
  { label: "S", value: 82, secondary: 62 },
  { label: "S", value: 50, secondary: 40 },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (values.variant || "single") as "single" | "grouped";
  const orientation = (values.orientation || "vertical") as "vertical" | "horizontal";
  const accentColor = values.accentColor || "#0ea5e9";
  const barRadius = Number(values.barRadius ?? "24");
  const showAverage = values.showAverage !== "false";

  return (
    <IosBarChart
      data={weeklyData}
      variant={variant}
      orientation={orientation}
      accentColor={accentColor}
      barRadius={Number.isFinite(barRadius) ? barRadius : 24}
      showAverage={showAverage}
    />
  );
}

export function DefaultPreview() {
  return <IosBarChart data={weeklyData} />;
}

export function GroupedPreview() {
  return <IosBarChart data={weeklyData} variant="grouped" />;
}
