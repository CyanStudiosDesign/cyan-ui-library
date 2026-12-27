"use client";

import { FuzzyText } from "./FuzzyText";

export function Playground({ values }: { values: Record<string, string> }) {
  const baseIntensity = Number(values.baseIntensity ?? "0.16");
  const hoverIntensity = Number(values.hoverIntensity ?? "0.55");
  const fuzzRange = Number(values.fuzzRange ?? "28");
  const enableHover = values.enableHover !== "false";

  return (
    <div className="flex justify-center p-4">
      <FuzzyText
        fontSize={44}
        baseIntensity={Number.isFinite(baseIntensity) ? baseIntensity : 0.16}
        hoverIntensity={Number.isFinite(hoverIntensity) ? hoverIntensity : 0.55}
        fuzzRange={Number.isFinite(fuzzRange) ? fuzzRange : 28}
        enableHover={enableHover}
      >
        {values.text || "404 SIGNAL"}
      </FuzzyText>
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex justify-center p-4">
      <FuzzyText fontSize={44}>404 SIGNAL</FuzzyText>
    </div>
  );
}
