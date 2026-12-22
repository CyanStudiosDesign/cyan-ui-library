"use client";

import { useId } from "react";
import { DEFAULT_GLASS_PRESS_TINT, DEFAULT_GLASS_TINT } from "@/lib/glass-optics";
import { Select, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ActionButtonPreview } from "@/registry/previews/action-button/ActionButtonPreview";
import { normalizePlaygroundColor, PlaygroundColorInput } from "./PlaygroundColorInput";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = {
  color: DEFAULT_GLASS_TINT, highlightColor: DEFAULT_GLASS_PRESS_TINT,
  size: "lg", material: "tinted", tempo: "default", iconPosition: "end",
  tint: "0.6", refraction: "1", reflection: "1", gap: "10", pull: "true", fail: "false",
};
const controls = [
  { name: "size", label: "Size", options: [["sm", "Small"], ["md", "Medium"], ["lg", "Large"], ["xl", "Extra large"]] },
  { name: "material", label: "Material", options: [["tinted", "Tinted"], ["clear", "Clear"]] },
  { name: "color", label: "Tinted color", kind: "color" },
  { name: "highlightColor", label: "Press tint", kind: "color" },
  { name: "tempo", label: "Label tempo", options: [["default", "Default"], ["quick", "Quick"]] },
  { name: "iconPosition", label: "Icon side", options: [["end", "End"], ["start", "Start"]] },
  { name: "gap", label: "Droplet gap", min: 2, max: 32, step: 1 },
  { name: "tint", label: "Tint", min: 0, max: 1, step: .05, clearOnly: true },
  { name: "refraction", label: "Refraction", min: 0, max: 2, step: .05, clearOnly: true },
  { name: "reflection", label: "Reflection", min: 0, max: 1, step: .05 },
  { name: "pull", label: "Pointer pull" },
  { name: "fail", label: "Simulate failure" },
] as const;

export function ActionButtonPlayground({ importCode }: { importCode: string }) {
  const id = useId();
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, (control, value) => {
    if ("kind" in control) return normalizePlaygroundColor(value, defaults[control.name]);
    if ("options" in control) return control.options.some(([option]) => option === value) ? value : defaults[control.name];
    if ("max" in control) {
      const number = Number(value);
      if (!value.trim() || !Number.isFinite(number)) return defaults[control.name];
      const snapped = Math.round(number / control.step) * control.step;
      return String(Number(Math.min(control.max, Math.max(control.min, snapped)).toFixed(2)));
    }
    return value === "true" || value === "false" ? value : defaults[control.name];
  });
  const size = settings.size === "sm" || settings.size === "md" || settings.size === "xl" ? settings.size : "lg";
  const material = settings.material === "clear" ? "clear" : "tinted";
  const fail = settings.fail === "true";
  const tempo = settings.tempo === "quick" ? "quick" : "default";
  const iconPosition = settings.iconPosition === "start" ? "start" : "end";
  const pull = settings.pull === "true";
  const color = material === "tinted" ? settings.color : undefined;
  const highlightColor = settings.highlightColor;
  const optics = {
    gap: Number(settings.gap),
    tint: Number(settings.tint),
    refraction: Number(settings.refraction),
    reflection: Number(settings.reflection),
  };

  return (
    <ComponentPlayground title="Action Button"
      preview={<ActionButtonPreview size={size} material={material} fail={fail}
        tempo={tempo} iconPosition={iconPosition} pull={pull} color={color} highlightColor={highlightColor} {...optics} />}
      code={`"use client";

${importCode}

export function DeployButton() {
  return (
    <ActionButton
      size="${size}"
      material="${material}"${color ? '\n      color="' + color + '"' : ""}
      highlightColor="${highlightColor}"
      tempo="${tempo}"
      iconPosition="${iconPosition}"
      pull={${pull}}
      gap={${optics.gap}}
      tint={${optics.tint}}
      refraction={${optics.refraction}}
      reflection={${optics.reflection}}
      onAction={async () => {
        await new Promise<void>((resolve) => setTimeout(resolve, 850));${fail ? '\n        throw new Error("Preview failure");' : ""}
      }}
      pendingLabel="Deploying"
      successLabel="Deployed"
      errorLabel="Try again"
    >
      Deploy to production
    </ActionButton>
  );
}`}
      reset={reset}
      changed={changed}
    >
      {controls.map((control) => {
        const controlId = `${id}-${control.name}`;
        if ("kind" in control) return (
          <PlaygroundColorInput key={control.name} id={controlId} label={control.label}
            value={settings[control.name]} disabled={control.name === "color" && material !== "tinted"}
            onChange={(value) => setSetting(control, value)} />
        );
        if ("options" in control) return (
          <div key={control.name} className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
            <label htmlFor={controlId} className="text-xs font-medium text-fg-muted">{control.label}</label>
            <Select id={controlId} title={control.label} value={settings[control.name]} onValueChange={(value) => setSetting(control, value)}>
              {control.options.map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
            </Select>
          </div>
        );
        if ("max" in control) return (
          <div key={control.name} className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
            <label htmlFor={controlId} className="text-xs font-medium text-fg-muted">{control.label}</label>
            <Slider id={controlId} ariaLabel={control.label}
              min={control.min} max={control.max} step={control.step}
              height={34} restHeight={8} bars={24} showValue
              formatValue={(value) => control.name === "gap" ? `${value} px` : value.toFixed(2)}
              value={Number(settings[control.name])}
              disabled={"clearOnly" in control && material !== "clear"}
              onChange={(value) => setSetting(control, String(value))} />
          </div>
        );
        return (
          <Switch key={control.name} label={control.label} checked={settings[control.name] === "true"}
            onChange={(value) => setSetting(control, String(value))}
            className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2" />
        );
      })}
    </ComponentPlayground>
  );
}
