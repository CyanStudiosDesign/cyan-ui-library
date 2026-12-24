"use client";

import { CountUp } from "./CountUp";

export function Playground({ values }: { values: Record<string, string> }) {
  const end = Number(values.end ?? "12840");
  const duration = Number(values.duration ?? "2");
  const separator = values.separator ?? ",";

  return (
    <CountUp
      key={`${end}-${duration}-${separator}`}
      start={0}
      end={Number.isFinite(end) ? end : 12840}
      duration={Number.isFinite(duration) ? duration : 2}
      separator={separator}
      className="text-5xl font-semibold leading-none text-fg"
    />
  );
}

export function DefaultPreview() {
  return (
    <CountUp
      start={0}
      end={12840}
      trigger="in-view"
      transition={{ delay: 0.15, duration: 2 }}
      viewport={{ once: true, amount: 0.5 }}
      separator=","
      className="text-5xl font-semibold leading-none text-fg"
    />
  );
}
