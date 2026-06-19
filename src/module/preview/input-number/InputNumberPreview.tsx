"use client";

import React from "react";
import { InputNumber } from "@/components/ui/input-number/InputNumber";

export function InputNumberHorizontalPreview() {
  const [value, setValue] = React.useState(1);
  return (
    <div className="w-full max-w-xl flex justify-center mx-auto">
      <InputNumber value={value} onChange={setValue} type="horizontal" />
    </div>
  );
}

export function InputNumberVariantsPreview() {
  const [val1, setVal1] = React.useState(10);
  const [val2, setVal2] = React.useState(5);
  const [val3, setVal3] = React.useState(1);

  return (
    <div className="w-full flex justify-center mx-auto">
      <div className="w-full max-w-xs flex flex-col items-center justify-center gap-6 p-4 bg-surface border border-border rounded-xl shadow-sm">
        {/* Vertical Stack Variant */}
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">
            Vertical Control
          </span>
          <InputNumber
            value={10}
            onChange={(v) => console.log(v)}
            type="vertical"
          />
        </div>

        {/* Compact Table-Row Variant */}
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">
            Compact Layout
          </span>
          <InputNumber
            value={5}
            onChange={(v) => console.log(v)}
            type="compact"
            min={1}
            max={10}
          />
        </div>

        {/* Labeled Structural Variant */}
        <div>
          <InputNumber
            value={1}
            onChange={(v) => console.log(v)}
            type="labeled"
            step={5}
          />
          <div className="w-full flex flex-col items-center space-y-1.5">
            <span className="text-xs text-center font-semibold text-fg-muted uppercase tracking-wider block w-full">
              Vertical Controls
            </span>
            <InputNumber value={val1} onChange={setVal1} type="vertical" />
          </div>

          {/* Compact Table-Row Variant */}
          <div className="w-full flex flex-col items-center space-y-1.5">
            <span className="text-xs text-center font-semibold text-fg-muted uppercase tracking-wider block w-full">
              Compact Layout
            </span>
            <InputNumber
              value={val2}
              onChange={setVal2}
              type="compact"
              min={1}
              max={10}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
