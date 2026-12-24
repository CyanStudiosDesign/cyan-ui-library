"use client";

import { Counter } from "./Counter";
import { CounterExample } from "@/site/docs/examples/CounterExample";

export function Playground({ values }: { values: Record<string, string> }) {
  const value = Number(values.value ?? "128");
  const duration = Number(values.duration ?? "0.55");

  return (
    <Counter
      value={Number.isFinite(value) ? value : 128}
      duration={Number.isFinite(duration) ? duration : 0.55}
      allowNegative
      className="text-5xl font-semibold text-fg"
    />
  );
}

export function DefaultPreview() {
  return <CounterExample />;
}
