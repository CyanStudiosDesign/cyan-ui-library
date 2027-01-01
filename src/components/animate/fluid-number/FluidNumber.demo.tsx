"use client";

import { useState } from "react";
import { RotateCcw, Shuffle } from "lucide-react";
import { FluidNumber } from "./FluidNumber";

type FormatStyle = "decimal" | "currency" | "percent" | "compact";

const FORMAT_MAP: Record<FormatStyle, Intl.NumberFormatOptions> = {
  decimal: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  currency: { style: "currency", currency: "USD" },
  percent: { style: "percent", maximumFractionDigits: 1 },
  compact: { notation: "compact", maximumFractionDigits: 1 },
};

const QUICK_VALUES: { value: number; format: FormatStyle; label: string }[] = [
  { value: 431.1, format: "decimal", label: "Decimal" },
  { value: 1299.99, format: "currency", label: "Currency" },
  { value: 0.824, format: "percent", label: "Percent" },
  { value: 12500, format: "compact", label: "Compact" },
  { value: -47.25, format: "decimal", label: "Negative" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const baseValue = Number(values.value ?? "1299.99");
  const safeBase = Number.isFinite(baseValue) ? baseValue : 1299.99;
  const formatStyle = (
    values.formatStyle && values.formatStyle in FORMAT_MAP
      ? values.formatStyle
      : "decimal"
  ) as FormatStyle;
  const animated = values.animated !== "false";
  const prefix = values.prefix ?? "";
  const suffix = values.suffix ?? "";

  const [delta, setDelta] = useState(0);
  const current = safeBase + delta;

  const stepAmount = formatStyle === "percent" ? 0.05 : formatStyle === "compact" ? 1200 : 12.5;

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6 py-4">
      <div className="flex min-h-16 items-center justify-center">
        <FluidNumber
          value={current}
          format={FORMAT_MAP[formatStyle]}
          prefix={prefix}
          suffix={suffix}
          animated={animated}
          className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setDelta((d) => Number((d - stepAmount * 10).toFixed(2)))}
          className="cursor-pointer rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-subtle"
        >
          -{(stepAmount * 10).toLocaleString("en-US")}
        </button>
        <button
          type="button"
          onClick={() => setDelta((d) => Number((d - stepAmount).toFixed(2)))}
          className="cursor-pointer rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-subtle"
        >
          -{stepAmount}
        </button>
        <button
          type="button"
          onClick={() => setDelta((d) => Number((d + stepAmount).toFixed(2)))}
          className="cursor-pointer rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-subtle"
        >
          +{stepAmount}
        </button>
        <button
          type="button"
          onClick={() => setDelta((d) => Number((d + stepAmount * 10).toFixed(2)))}
          className="cursor-pointer rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-subtle"
        >
          +{(stepAmount * 10).toLocaleString("en-US")}
        </button>
        {delta !== 0 && (
          <button
            type="button"
            onClick={() => setDelta(0)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-subtle px-3 py-1.5 text-xs font-medium text-fg-muted transition-colors hover:text-fg"
          >
            <RotateCcw className="size-3" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

export function DefaultPreview() {
  const [index, setIndex] = useState(0);
  const current = QUICK_VALUES[index];

  return (
    <div className="flex w-full flex-col items-center gap-5 py-3">
      <div className="flex min-h-14 items-center justify-center">
        <FluidNumber
          value={current.value}
          format={FORMAT_MAP[current.format]}
          className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setIndex((i) => (i + 1) % QUICK_VALUES.length)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-subtle"
        >
          <Shuffle className="size-3" />
          Shuffle value ({current.label})
        </button>
      </div>
    </div>
  );
}

export function FormatShowcase() {
  const [boost, setBoost] = useState(false);

  const cards: {
    label: string;
    value: number;
    format: Intl.NumberFormatOptions;
    prefix?: string;
    suffix?: string;
  }[] = [
    {
      label: "Monthly Revenue",
      value: boost ? 28490.5 : 14250.25,
      format: { style: "currency", currency: "USD" },
    },
    {
      label: "Active Requests",
      value: boost ? 148200 : 12500,
      format: { notation: "compact", maximumFractionDigits: 1 },
    },
    {
      label: "Conversion Rate",
      value: boost ? 0.864 : 0.428,
      format: { style: "percent", maximumFractionDigits: 1 },
    },
    {
      label: "Latency Delta",
      value: boost ? -47.25 : 18.4,
      format: { minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "exceptZero" },
      suffix: " ms",
    },
  ];

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cards.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1.5 rounded-radius border border-border bg-surface p-4"
          >
            <span className="text-xs font-medium text-fg-muted">{item.label}</span>
            <FluidNumber
              value={item.value}
              format={item.format}
              prefix={item.prefix}
              suffix={item.suffix}
              className="text-3xl font-semibold text-fg"
            />
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setBoost((b) => !b)}
          className="cursor-pointer rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-subtle"
        >
          Toggle Snapshot
        </button>
      </div>
    </div>
  );
}
