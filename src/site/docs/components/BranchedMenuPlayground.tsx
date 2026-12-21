"use client";

import { useId } from "react";
import { Slider } from "@/components/ui/slider";
import { BranchedMenuPreview } from "@/registry/previews/branched-menu/BranchedMenuPreview";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = {
  width: "300",
  rowHeight: "40",
  indent: "34",
  drawDuration: "180",
  foldDuration: "220",
};

type Control = {
  name: keyof typeof defaults;
  label: string;
  min: number;
  max: number;
  unit: "px" | "ms";
};

// Add a prop here only when it should be editable in the playground.
const controls: Control[] = [
  { name: "width", label: "Width", min: 200, max: 540, unit: "px" },
  { name: "rowHeight", label: "Row height", min: 28, max: 68, unit: "px" },
  { name: "indent", label: "Indent", min: 16, max: 68, unit: "px" },
  { name: "drawDuration", label: "Line speed", min: 0, max: 600, unit: "ms" },
  { name: "foldDuration", label: "Fold duration", min: 0, max: 600, unit: "ms" },
];

function normalize(control: Control, value: string) {
  if (!/^\d+$/.test(value)) return defaults[control.name];
  return String(Math.max(control.min, Math.min(control.max, Number(value))));
}

export function BranchedMenuPlayground({ importCode }: { importCode: string }) {
  const id = useId();
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, normalize);
  const attributes = controls
    .filter(({ name }) => settings[name] !== defaults[name])
    .map(({ name }) => ` ${name}={${Number(settings[name])}}`)
    .join("");

  return (
    <ComponentPlayground
      title="Branched Menu"
      preview={
        <BranchedMenuPreview
          width={Number(settings.width)}
          rowHeight={Number(settings.rowHeight)}
          indent={Number(settings.indent)}
          drawDuration={Number(settings.drawDuration)}
          foldDuration={Number(settings.foldDuration)}
        />
      }
      code={`${importCode}\n\n<BranchedMenu${attributes} />`}
      reset={reset}
      changed={changed}
    >
      {controls.map((control) => {
        const inputId = `${id}-${control.name}`;
        return (
          <div key={control.name} className="flex min-w-0 flex-col gap-1 rounded-md bg-subtle px-3 py-2.5">
            <label htmlFor={inputId} className="text-xs font-medium text-fg-muted">{control.label}</label>
            <Slider
              id={inputId}
              ariaLabel={control.label}
              min={control.min}
              max={control.max}
              value={Number(settings[control.name])}
              onChange={(value) => setSetting(control, String(value))}
              height={36}
              restHeight={9}
              bars={24}
              showValue
              formatValue={(value) => `${value} ${control.unit}`}
            />
          </div>
        );
      })}
    </ComponentPlayground>
  );
}
