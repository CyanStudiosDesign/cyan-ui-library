"use client";

import { useId } from "react";
import { DEFAULT_GLASS_PRESS_TINT, DEFAULT_GLASS_TINT } from "@/lib/glass-optics";
import { GlassDemo } from "@/components/blocks/glass-button";
import { Select, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { normalizePlaygroundColor, PlaygroundColorInput } from "./PlaygroundColorInput";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = {
  color: DEFAULT_GLASS_TINT, highlightColor: DEFAULT_GLASS_PRESS_TINT,
  material: "clear", size: "md", pull: "true", imageLens: "true",
  refraction: "1", frost: "0", reflection: "1", smoothness: "0.5", mergeDistance: "12",
};
const controls = [
  { name: "material", label: "Material", options: [["clear", "Clear"], ["tinted", "Tinted"]] },
  { name: "color", label: "Tinted color", kind: "color" },
  { name: "highlightColor", label: "Press tint", kind: "color" },
  { name: "size", label: "Size", options: [["sm", "Small"], ["md", "Medium"], ["lg", "Large"], ["xl", "Extra large"]] },
  { name: "refraction", label: "Refraction", max: 2 },
  { name: "frost", label: "Frost", max: 1 },
  { name: "reflection", label: "Reflection", max: 1 },
  { name: "smoothness", label: "Smoothness", max: 1 },
  { name: "mergeDistance", label: "Merge distance", max: 32, step: 1 },
  { name: "pull", label: "Pointer pull" },
  { name: "imageLens", label: "Sample backdrop image" },
] as const;

export function GlassButtonPlayground({ importCode }: { importCode: string }) {
  const id = useId();
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, (control, value) => {
    if ("kind" in control) return normalizePlaygroundColor(value, defaults[control.name]);
    if ("options" in control) return control.options.some(([option]) => option === value) ? value : defaults[control.name];
    if ("max" in control) {
      const number = Number(value);
      const step = "step" in control ? control.step : .05;
      return value.trim() && Number.isFinite(number)
        ? String(Number((Math.round(Math.min(control.max, Math.max(0, number)) / step) * step).toFixed(2)))
        : defaults[control.name];
    }
    return String(value !== "false");
  });
  const material = settings.material === "tinted" ? "tinted" : "clear";
  const size = settings.size === "sm" || settings.size === "lg" || settings.size === "xl" ? settings.size : "md";
  const pull = settings.pull === "true";
  const imageLens = settings.imageLens === "true" && material === "clear";
  const color = material === "tinted" ? settings.color : undefined;
  const highlightColor = settings.highlightColor;
  const optics = {
    refraction: Number(settings.refraction), frost: Number(settings.frost),
    reflection: Number(settings.reflection), smoothness: Number(settings.smoothness),
  };
  const mergeDistance = Number(settings.mergeDistance);
  const colorProps = ` highlightColor="${highlightColor}"${color ? ` color="${color}"` : ""}`;
  const code = `"use client";

import { ${imageLens ? "useRef, " : ""}useState } from "react";
${importCode.replace("{ GlassButton }", "{ GlassButton, GlassMergeGroup }")}

export function GlassPair() {
  const [saved, setSaved] = useState(false);
  ${imageLens ? "const backdropRef = useRef<HTMLDivElement>(null);\n  " : ""}return (
    <div${imageLens ? " ref={backdropRef}" : ""} className="grid min-h-52 place-items-center bg-cover bg-center"
      style={{ backgroundImage: "url(/studio.jpg)" }}>
      <GlassMergeGroup mergeDistance={${mergeDistance}} className="flex flex-wrap justify-center gap-[18px]">
        <GlassButton material="${material}" size="${size}" pull={${pull}} tint={0.38}
          refraction={${optics.refraction}} frost={${optics.frost}}
          reflection={${optics.reflection}} smoothness={${optics.smoothness}}${colorProps}${imageLens ? '\n          src="/studio.jpg" backdropRef={backdropRef}' : ""}
          onClick={() => setSaved((current) => !current)}>
          {saved ? "Saved" : "Save changes"}
        </GlassButton>
        <GlassButton material="${material}" size="${size}" pull={${pull}} tint={0.38}
          refraction={${optics.refraction}} frost={${optics.frost}}
          reflection={${optics.reflection}} smoothness={${optics.smoothness}}${colorProps}
          onClick={() => setSaved(false)}>
          Reset
        </GlassButton>
      </GlassMergeGroup>
    </div>
  );
}`;
  return (
    <ComponentPlayground title="Glass Button"
      preview={<GlassDemo material={material} size={size} pull={pull} imageLens={imageLens} mergeDistance={mergeDistance} color={color} highlightColor={highlightColor} {...optics} />}
      code={code} reset={reset} changed={changed}>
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
            <Slider id={controlId} ariaLabel={control.label} min={0} max={control.max} step={"step" in control ? control.step : .05}
              height={34} restHeight={8} bars={24} showValue formatValue={(value) => control.name === "mergeDistance" ? `${value} px` : value.toFixed(2)}
              disabled={control.name === "refraction" && material === "tinted"}
              value={Number(settings[control.name])} onChange={(value) => setSetting(control, String(value))} />
          </div>
        );
        return (
          <Switch key={control.name} label={control.label} checked={settings[control.name] === "true"}
            disabled={control.name === "imageLens" && material === "tinted"}
            onChange={(value) => setSetting(control, String(value))}
            className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2" />
        );
      })}
    </ComponentPlayground>
  );
}
