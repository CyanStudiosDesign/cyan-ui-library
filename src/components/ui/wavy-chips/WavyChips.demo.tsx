"use client";

import { WavyChips } from "./WavyChips";

const DEMO_ITEMS = [
  { value: "all", label: "All" },
  { value: "blocks", label: "Blocks" },
  { value: "inputs", label: "Inputs" },
  { value: "navigation", label: "Navigation" },
  { value: "display", label: "Display" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <WavyChips
      items={DEMO_ITEMS}
      defaultValue="all"
      smoothness={Number(values.smoothness ?? 0.45)}
    />
  );
}

export function DefaultPreview() {
  return <WavyChips items={DEMO_ITEMS} defaultValue="all" />;
}
