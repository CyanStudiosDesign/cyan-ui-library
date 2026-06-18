"use client";

import React from "react";
import { InputNumber } from "@/components/ui/input-number/InputNumber";

export function InputNumberHorizontalPreview() {
  const [value, setValue] = React.useState(1);
  return (
    <div className="w-full max-w-xl flex justify-center">
      <InputNumber value={value} onChange={setValue} type="horizontal" />
    </div>
  );
}

export function InputNumberVariantsPreview() {
  return (
    <div className="w-full max-w-xl flex justify-center">
      <div className="flex flex-col gap-6 p-4 bg-surface border border-border rounded-xl max-w-sm shadow-sm">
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
        </div>
      </div>
    </div>
  );
}
