"use client";

import { useId } from "react";
import { Select, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { wavyNavbarItems } from "@/registry/components/wavy-navbar";
import { WavyNavbarPreview } from "@/registry/previews/wavy-navbar/WavyNavbarPreview";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = { defaultValue: "overview", hoverPreview: "true", smoothness: "0.5" };
const controls = [
  { name: "defaultValue", label: "Initial selection" },
  { name: "hoverPreview", label: "Hover preview" },
  { name: "smoothness", label: "Smoothness" },
] as const;

export function WavyNavbarPlayground({ importCode }: { importCode: string }) {
  const id = useId();
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, (control, value) => {
    if (control.name === "defaultValue") return wavyNavbarItems.some((item) => item.value === value) ? value : defaults.defaultValue;
    if (control.name === "hoverPreview") return String(value !== "false");
    const number = Number(value);
    return value.trim() && Number.isFinite(number)
      ? String(Math.round(Math.min(1, Math.max(0, number)) * 20) / 20)
      : defaults.smoothness;
  });
  const smoothness = Number(settings.smoothness);
  const hoverPreview = settings.hoverPreview === "true";
  const code = `${importCode}

<WavyNavbar
  aria-label="Product views"
  defaultValue="${settings.defaultValue}"
  hoverPreview={${hoverPreview}}
  smoothness={${smoothness}}
  items={[
${wavyNavbarItems.map(({ value, label }) => `    { value: "${value}", label: "${label}" },`).join("\n")}
  ]}
/>`;

  return (
    <ComponentPlayground title="Wavy Navbar"
      preview={<WavyNavbarPreview defaultValue={settings.defaultValue} hoverPreview={hoverPreview} smoothness={smoothness} />}
      code={code} reset={reset} changed={changed}>
      <div className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
        <label htmlFor={id} className="text-xs font-medium text-fg-muted">{controls[0].label}</label>
        <Select id={id} title={controls[0].label} value={settings.defaultValue} onValueChange={(next) => setSetting(controls[0], next)}>
          {wavyNavbarItems.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}
        </Select>
      </div>
      <div className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
        <label htmlFor={`${id}-smoothness`} className="text-xs font-medium text-fg-muted">{controls[2].label}</label>
        <Slider id={`${id}-smoothness`} ariaLabel={controls[2].label} min={0} max={1} step={.05}
          height={34} restHeight={8} bars={24} showValue
          value={smoothness} onChange={(next) => setSetting(controls[2], String(next))} />
      </div>
      <Switch label={controls[1].label} checked={hoverPreview}
        onChange={(next) => setSetting(controls[1], String(next))}
        className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2" />
    </ComponentPlayground>
  );
}
