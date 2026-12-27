"use client";

import { FoldText } from "./FoldText";

export function Playground({ values }: { values: Record<string, string> }) {
  const foldAngle = Number(values.foldAngle ?? "78");
  const duration = Number(values.duration ?? "520");
  const stagger = Number(values.stagger ?? "28");
  const trigger = (values.trigger || "hover") as "hover" | "click" | "mount";
  const splitBy = (values.splitBy || "chars") as "chars" | "words";

  return (
    <div className="flex justify-center p-4">
      <FoldText
        text={values.text || "Fold Into View"}
        foldAngle={Number.isFinite(foldAngle) ? foldAngle : 78}
        duration={Number.isFinite(duration) ? duration : 520}
        stagger={Number.isFinite(stagger) ? stagger : 28}
        trigger={trigger}
        splitBy={splitBy}
        className="text-3xl font-bold tracking-tight text-fg"
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex justify-center p-4">
      <FoldText
        text="Fold Into View"
        className="text-3xl font-bold tracking-tight text-fg"
      />
    </div>
  );
}
