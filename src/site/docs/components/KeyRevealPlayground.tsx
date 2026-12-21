"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Input } from "@/components/ui/input-group";
import { KeyReveal, type KeyRevealProps } from "@/components/ui/key-reveal";
import { Select, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = {
  value: "rb_demo_9Vx2Lm74",
  label: "API key",
  reveal: "toggle",
  visibleStart: "3",
  visibleEnd: "4",
  hideAfter: "5000",
  width: "22rem",
  radius: "var(--radius)",
  copyable: "true",
  showIcon: "true",
  disabled: "false",
  className: "",
};

type Setting = keyof typeof defaults;
type Settings = typeof defaults;
type Control = {
  name: Setting;
  label: string;
} & (
  | { kind: "text"; maxLength: number; placeholder?: string }
  | { kind: "slider"; max: number; step?: number; unit?: string }
  | { kind: "dimension"; min: number; max: number; defaultPosition: number }
  | { kind: "select" }
  | { kind: "switch" }
);

// Only props listed here get controls and URL parameters.
const controls: Control[] = [
  { name: "value", label: "Demo value", kind: "text", maxLength: 128 },
  { name: "label", label: "Accessible label", kind: "text", maxLength: 80 },
  { name: "reveal", label: "Reveal mode", kind: "select" },
  { name: "visibleStart", label: "Visible start", kind: "slider", max: 128 },
  { name: "visibleEnd", label: "Visible end", kind: "slider", max: 128 },
  { name: "hideAfter", label: "Hide after", kind: "slider", max: 30000, step: 100, unit: "ms" },
  { name: "width", label: "Width", kind: "dimension", min: 120, max: 720, defaultPosition: 352 },
  { name: "radius", label: "Radius", kind: "dimension", min: 0, max: 64, defaultPosition: 12 },
  { name: "className", label: "Class name", kind: "text", maxLength: 128, placeholder: "Optional" },
  { name: "copyable", label: "Copy button", kind: "switch" },
  { name: "showIcon", label: "Key icon", kind: "switch" },
  { name: "disabled", label: "Disabled", kind: "switch" },
];

export function KeyRevealPlayground({ importCode }: { importCode: string }) {
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, normalize);
  const props = toProps(settings);

  return (
    <ComponentPlayground
      title="Key Reveal"
      preview={<KeyReveal {...props} />}
      code={formatCode(importCode, props)}
      reset={reset}
      changed={changed}
      description="Use a sample value. Changes are saved in the URL."
    >
      {controls.map((control) => (
        <PropControl
          key={control.name}
          control={control}
          value={settings[control.name]}
          characterCount={Array.from(settings.value).length}
          onChange={(value) => setSetting(control, value)}
        />
      ))}
    </ComponentPlayground>
  );
}

function PropControl({ control, value, characterCount, onChange }: {
  control: Control;
  value: string;
  characterCount: number;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const lengthProbe = useRef<HTMLSpanElement>(null);
  const [measuredLength, setMeasuredLength] = useState<number>();

  useEffect(() => {
    const probe = lengthProbe.current;
    if (!probe) return;
    const observer = new ResizeObserver(([entry]) => setMeasuredLength(Math.round(entry.contentRect.width)));
    observer.observe(probe);
    return () => observer.disconnect();
  }, [value]);

  const labelClass = "text-xs font-medium text-fg-muted";

  if (control.kind === "switch") {
    return (
      <Switch
        switchText={control.label}
        checked={value === "true"}
        onCheckedChange={(checked) => onChange(String(checked))}
        className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2 [&>button]:shrink-0 [&>span]:text-xs [&>span]:font-medium [&>span]:text-fg-muted"
      />
    );
  }

  if (control.kind === "slider" || control.kind === "dimension") {
    const isDimension = control.kind === "dimension";
    const isPixelValue = /^\d+(?:px)?$/.test(value);
    const position = isDimension && !isPixelValue
      ? measuredLength ?? control.defaultPosition
      : Number(value.replace(/px$/, ""));
    const min = isDimension ? control.min : 0;
    const max = control.name === "visibleStart" || control.name === "visibleEnd"
      ? Math.max(1, characterCount - 1, position)
      : Math.max(control.max, position);
    const step = control.kind === "slider" ? control.step ?? 1 : 1;
    function formatPosition(next: number) {
      if (isDimension) {
        return `${next} px`;
      }
      if (control.kind === "slider" && control.unit === "ms") {
        return next === 0 ? "Off" : `${next} ms`;
      }
      return String(next);
    }

    return (
      <div className="relative flex min-w-0 flex-col gap-1 rounded-md bg-subtle px-3 py-2.5">
        {isDimension && !isPixelValue && (
          <span ref={lengthProbe} aria-hidden="true" className="invisible pointer-events-none absolute top-0 left-0 h-px" style={{ width: value }} />
        )}
        <label htmlFor={id} className={labelClass}>{control.label}</label>
        <Slider
          id={id}
          min={Math.min(min, position)}
          max={max}
          step={position % step === 0 ? step : 1}
          value={position}
          ariaLabel={control.label}
          height={36}
          restHeight={9}
          bars={24}
          showValue
          formatValue={formatPosition}
          onChange={(next) => onChange(
            String(next),
          )}
        />
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
      <label htmlFor={id} className={labelClass}>{control.label}</label>
      {control.kind === "select" ? (
        <Select id={id} title={control.label} value={value} onValueChange={onChange}>
          <SelectItem value="toggle">Toggle</SelectItem>
          <SelectItem value="hold">Hold</SelectItem>
        </Select>
      ) : (
        <Input
          id={id}
          inputSize="sm"
          maxLength={control.maxLength}
          placeholder={control.placeholder ?? ""}
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
        />
      )}
    </div>
  );
}

function normalize(control: Control, value: string) {
  switch (control.kind) {
    case "text":
      return value.slice(0, control.maxLength);
    case "slider":
      if (!/^\d+$/.test(value)) return defaults[control.name];
      // Keep longer auto-hide values from existing links.
      return String(Math.min(Number(value), control.name === "hideAfter" ? 600000 : control.max));
    case "dimension":
      return value.trim().slice(0, 64) || defaults[control.name];
    case "switch":
      return value === "true" || value === "false" ? value : defaults[control.name];
    case "select":
      return value === "hold" ? "hold" : "toggle";
  }
}

function toProps(settings: Settings) {
  return {
    value: settings.value,
    label: settings.label.trim() || defaults.label,
    reveal: settings.reveal === "hold" ? "hold" : "toggle",
    visibleStart: Number(settings.visibleStart || defaults.visibleStart),
    visibleEnd: Number(settings.visibleEnd || defaults.visibleEnd),
    hideAfter: Number(settings.hideAfter || defaults.hideAfter),
    width: /^\d+$/.test(settings.width) ? Number(settings.width) : settings.width,
    radius: /^\d+$/.test(settings.radius) ? Number(settings.radius) : settings.radius,
    copyable: settings.copyable === "true",
    showIcon: settings.showIcon === "true",
    disabled: settings.disabled === "true",
    className: settings.className,
  } satisfies KeyRevealProps;
}

function formatCode(importCode: string, props: ReturnType<typeof toProps>) {
  const defaultProps = toProps(defaults);
  const names = Object.keys(props) as (keyof typeof props)[];
  const attributes = names
    .filter((name) => name === "value" || props[name] !== defaultProps[name])
    .map((name) => `  ${name}={${JSON.stringify(props[name])}}`);

  return `${importCode}\n\n<KeyReveal\n${attributes.join("\n")}\n/>`;
}
