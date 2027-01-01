"use client";

import { CometDial } from "./CometDial";

export function Playground({ values }: { values: Record<string, string> }) {
  const value = values.value !== undefined ? Number(values.value) : 62;
  const size = values.size ? Number(values.size) : 250;
  const sweep = values.sweep ? Number(values.sweep) : 320;
  const thickness = values.thickness ? Number(values.thickness) : 5;
  const speed = values.speed ? Number(values.speed) : 25;
  const momentum = values.momentum !== undefined ? Number(values.momentum) : 1;
  const tapBounce =
    values.tapBounce !== undefined ? Number(values.tapBounce) : 0.2;
  const disabled = values.disabled === "true";

  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <CometDial
        value={value}
        size={size}
        sweep={sweep}
        thickness={thickness}
        speed={speed}
        momentum={momentum}
        tapBounce={tapBounce}
        disabled={disabled}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex min-h-[280px] items-center justify-center">
      <CometDial defaultValue={62} />
    </div>
  );
}
