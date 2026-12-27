"use client";

import { RotatingText } from "./RotatingText";

export function Playground({ values }: { values: Record<string, string> }) {
  const stayDuration = Number(values.stayDuration ?? "0.9");
  const loop = values.loop !== "false";

  return (
    <div className="w-full text-left">
      <span className="block text-left text-3xl font-semibold leading-tight text-fg">
        Build interfaces that feel{" "}
        <RotatingText
          key={`${stayDuration}-${loop}`}
          text={["fast", "polished", "reusable"]}
          stayDuration={Number.isFinite(stayDuration) ? stayDuration : 0.9}
          loop={loop}
          className="text-primary"
        />
      </span>
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="w-full text-left">
      <span className="block text-left text-3xl font-semibold leading-tight text-fg md:text-4xl">
        Build interfaces that feel{" "}
        <RotatingText
          text={["fast", "polished", "reusable"]}
          trigger="in-view"
          stayDuration={0.9}
          transition={{ duration: 0.38, staggerChildren: 0.045 }}
          viewport={{ once: true, amount: 0.45 }}
          className="text-primary"
        />
      </span>
    </div>
  );
}
