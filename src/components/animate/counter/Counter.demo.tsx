"use client";

import { useState } from "react";
import { FluidButton } from "@/components/blocks/glass-button";
import { Counter } from "./Counter";

export function Playground({ values }: { values: Record<string, string> }) {
  const initialValue = Number(values.value ?? "2048");
  const duration = Number(values.duration ?? "0.55");
  const [delta, setDelta] = useState(0);
  const base = Number.isFinite(initialValue) ? initialValue : 2048;

  return (
    <div className="flex flex-col items-center gap-4">
      <Counter
        value={base + delta}
        duration={Number.isFinite(duration) ? duration : 0.55}
        allowNegative
        className="text-5xl font-semibold text-fg"
      />
      <div className="flex items-center gap-2">
        <FluidButton
          size="sm"
          material="clear"
          onClick={() => setDelta((d) => d - 1)}
        >
          -1
        </FluidButton>
        <FluidButton
          size="sm"
          material="clear"
          onClick={() => setDelta((d) => d + 1)}
        >
          +1
        </FluidButton>
      </div>
    </div>
  );
}

export function DefaultPreview() {
  return <Playground values={{ value: "2048", duration: "0.55" }} />;
}
