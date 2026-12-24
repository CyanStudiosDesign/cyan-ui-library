"use client";

import { CircularText } from "./CircularText";

export function Playground({ values }: { values: Record<string, string> }) {
  const radius = Number(values.radius ?? "120");
  const duration = Number(values.duration ?? "6");

  return (
    <CircularText
      text={values.text || "Cyan * Studios * "}
      radius={Number.isFinite(radius) ? radius : 120}
      duration={Number.isFinite(duration) ? duration : 6}
      className="text-fg"
    />
  );
}

export function DefaultPreview() {
  return (
    <CircularText
      text="Cyan * Studios * "
      trigger="in-view"
      transition={{ duration: 6 }}
      viewport={{ once: true, amount: 0.6 }}
      radius={120}
      className="text-fg"
    />
  );
}
