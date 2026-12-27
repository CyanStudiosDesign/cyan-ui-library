"use client";

import { CircularText } from "./CircularText";

export function Playground({ values }: { values: Record<string, string> }) {
  const radius = Number(values.radius ?? "92");
  const duration = Number(values.duration ?? "6");

  return (
    <CircularText
      text={values.text || "Cyan * Studios * "}
      radius={Number.isFinite(radius) ? radius : 92}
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
      radius={92}
      className="text-fg"
    />
  );
}
