"use client";

import { useState } from "react";
import {
  RangeSlider,
  RangeSliderContent,
  RangeSliderThumb,
} from "@/components/ui/range-slider/RangeSlider";

export function RangeSliderSinglePreview() {
  return (
    <div className="w-full max-w-sm">
      <RangeSlider min={0} max={100} defaultValue={[40]}>
        <RangeSliderContent />
        <RangeSliderThumb index={0} />
      </RangeSlider>
    </div>
  );
}

export function RangeSliderDualPreview() {
  return (
    <div className="w-full max-w-sm">
      <RangeSlider
        min={0}
        max={1000}
        step={50}
        defaultValue={[250, 750]}
      >
        <RangeSliderContent />
        <RangeSliderThumb index={0} />
        <RangeSliderThumb index={1} />
      </RangeSlider>
    </div>
  );
}

export function RangeSliderControlledPreview() {
  const [range, setRange] = useState([20, 80]);

  return (
    <div className="w-full max-w-sm space-y-4 rounded-xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex justify-between text-xs text-fg-muted">
        <span>Selected range:</span>
        <span className="font-bold text-primary">
          {range.join(" - ")}
        </span>
      </div>

      <RangeSlider
        min={0}
        max={100}
        step={5}
        defaultValue={range}
        onChange={setRange}
      >
        <RangeSliderContent />
        <RangeSliderThumb index={0} />
        <RangeSliderThumb index={1} />
      </RangeSlider>
    </div>
  );
}