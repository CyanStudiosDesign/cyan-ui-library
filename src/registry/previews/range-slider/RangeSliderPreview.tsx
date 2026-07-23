"use client";

import { useState } from "react";
import {
  RangeSlider,
  RangeSliderContent,
  RangeSliderThumb,
} from "@/components/ui/range-slider/RangeSlider";

export function RangeSliderSinglePreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <RangeSlider min={0} max={100} defaultValue={[40]}>
        <RangeSliderContent />
        <RangeSliderThumb index={0} />
      </RangeSlider>
    </div>
  );
}

export function RangeSliderDualPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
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
    <div className="w-full max-w-sm space-y-4 rounded-xl border border-border bg-surface p-6 shadow-sm mx-auto">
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

// --- Add-on Section: Extra Combined Document Previews ---
export function RangeSliderVariantsPreview() {
  const [range, setRange] = useState([250, 750]);

  return (
    <div className="flex flex-col gap-8 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Single Value Control Selector */}
      <div className="space-y-1.5">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">Volume Level (Single Thumb)</span>
        <RangeSlider min={0} max={100} defaultValue={[40]}>
          <RangeSliderContent />
          <RangeSliderThumb index={0} />
        </RangeSlider>
      </div>

      {/* Category 2: Dual Bound Interval Protection Filter */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">Price Bounds (Dual Thumb)</span>
          <span className="text-xs font-mono font-bold text-primary">${range[0]} - ${range[1]}</span>
        </div>
        <RangeSlider min={0} max={1000} step={50} defaultValue={range} onChange={setRange}>
          <RangeSliderContent />
          <RangeSliderThumb index={0} />
          <RangeSliderThumb index={1} />
        </RangeSlider>
      </div>
    </div>
  );
}