"use client";

import { useState } from "react";
import { ColorPicker } from "./ColorPicker";

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (values.variant === "popover" ? "popover" : "inline") as "popover" | "inline";
  const showSwatches = values.showSwatches !== "false";
  const showHexInput = values.showHexInput !== "false";
  const disabled = values.disabled === "true";
  const [color, setColor] = useState(values.value || "#38bdf8");

  return (
    <div className="flex min-h-[280px] w-full items-center justify-center p-4">
      <ColorPicker
        variant={variant}
        value={values.value || color}
        onChange={setColor}
        showSwatches={showSwatches}
        showHexInput={showHexInput}
        disabled={disabled}
      />
    </div>
  );
}

export function DefaultPreview() {
  const [color, setColor] = useState("#38bdf8");

  return (
    <div className="flex w-full items-center justify-center p-4">
      <ColorPicker
        label="Accent"
        variant="popover"
        value={color}
        onChange={setColor}
      />
    </div>
  );
}
