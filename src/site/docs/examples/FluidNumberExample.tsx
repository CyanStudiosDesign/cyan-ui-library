"use client";

import { useState } from "react";
import { FluidNumber } from "@/components/animate/fluid-number";

const samples = [
  { value: 431.1, format: { minimumFractionDigits: 2, maximumFractionDigits: 2 } },
  { value: 12500, format: { notation: "compact" as const } },
  { value: 82.4, format: { style: "percent" as const, maximumFractionDigits: 1 } },
  { value: 1299.99, format: { style: "currency" as const, currency: "USD" } },
  { value: -47.25, format: { minimumFractionDigits: 2, maximumFractionDigits: 2 } },
];

export function FluidNumberExample() {
  const [index, setIndex] = useState(0);
  const current = samples[index];
  return (
    <div className="flex flex-col items-center gap-7">
      <button type="button" className="rounded-full border border-border bg-surface px-5 py-2 text-sm text-fg" onClick={() => setIndex((i) => (i + 1) % samples.length)}>
        Shuffle value
      </button>
      <FluidNumber value={current.value} format={current.format} className="text-5xl font-semibold leading-none text-fg" />
      <p className="text-sm text-fg-muted">Currency · percentage · decimals · signs</p>
    </div>
  );
}
