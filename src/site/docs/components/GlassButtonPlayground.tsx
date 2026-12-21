"use client";

import { useId } from "react";
import { GlassDemo } from "@/components/blocks/glass-button";
import { Select, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = { material: "clear", size: "md", pull: "true" };
const controls = [
  { name: "material", label: "Material", options: [["clear", "Clear"], ["tinted", "Tinted"]] },
  { name: "size", label: "Size", options: [["sm", "Small"], ["md", "Medium"], ["lg", "Large"], ["xl", "Extra large"]] },
  { name: "pull", label: "Pointer pull" },
] as const;

export function GlassButtonPlayground({ importCode }: { importCode: string }) {
  const id = useId();
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, (control, value) => {
    if ("options" in control) return control.options.some(([option]) => option === value) ? value : defaults[control.name];
    return String(value !== "false");
  });
  const material = settings.material === "tinted" ? "tinted" : "clear";
  const size = settings.size === "sm" || settings.size === "lg" || settings.size === "xl" ? settings.size : "md";
  const pull = settings.pull === "true";
  const code = `${importCode}

<GlassButton material="${material}" size="${size}" pull={${pull}}${material === "tinted" ? ' className="bg-primary text-primary-fg"' : ""}>
  Save changes
</GlassButton>`;
  return (
    <ComponentPlayground title="Glass Button" preview={<GlassDemo material={material} size={size} pull={pull} />}
      code={code} reset={reset} changed={changed}>
      {controls.map((control) => "options" in control ? (
        <div key={control.name} className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
          <label htmlFor={`${id}-${control.name}`} className="text-xs font-medium text-fg-muted">{control.label}</label>
          <Select id={`${id}-${control.name}`} title={control.label} value={settings[control.name]} onValueChange={(value) => setSetting(control, value)}>
            {control.options.map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
          </Select>
        </div>
      ) : (
        <Switch key={control.name} label={control.label} checked={pull} onChange={(value) => setSetting(control, String(value))}
          className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2" />
      ))}
    </ComponentPlayground>
  );
}
