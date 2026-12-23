"use client";

import { Suspense, useId } from "react";
import { Select, SelectItem } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { playgroundConfigMap } from "@/registry/_generated/playground-configs";
import { playgroundPreviewMap } from "@/registry/_generated/playground-previews";
import type { PlaygroundControl } from "@/registry/types";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";
import { normalizePlaygroundColor, PlaygroundColorInput } from "./PlaygroundColorInput";

function buildDefaults(controls: readonly PlaygroundControl[]): Record<string, string> {
  const defaults: Record<string, string> = {};
  for (const control of controls) {
    defaults[control.name] = String(control.defaultValue);
  }
  return defaults;
}

function normalizeControlValue(
  control: PlaygroundControl,
  value: string,
  fallback: string,
): string {
  switch (control.type) {
    case "boolean":
      return value === "true" || value === "false" ? value : fallback;
    case "select":
      return control.options.some(([option]) => option === value) ? value : fallback;
    case "range": {
      const num = Number(value);
      if (!value.trim() || !Number.isFinite(num)) return fallback;
      const snapped = Math.round(num / control.step) * control.step;
      const clamped = Math.min(control.max, Math.max(control.min, snapped));
      return String(Number(clamped.toFixed(2)));
    }
    case "color":
      return normalizePlaygroundColor(value, fallback);
    case "text":
      return value;
  }
}

export function UniversalPlayground({
  slug,
  title,
  importCode,
}: {
  slug: string;
  title: string;
  importCode: string;
}) {
  const id = useId();
  const playground = playgroundConfigMap[slug];
  const PreviewComponent = playgroundPreviewMap[slug];

  const controls = playground?.controls ?? [];
  const defaults = buildDefaults(controls);

  const { settings, setSetting, reset, changed } = usePlaygroundSettings(
    defaults,
    controls,
    (control, value) => normalizeControlValue(control, value, defaults[control.name]),
  );

  if (!playground || !PreviewComponent) {
    return null;
  }

  return (
    <ComponentPlayground
      title={title}
      description={playground.description}
      preview={
        <Suspense
          fallback={
            <div role="status" className="grid min-h-40 place-items-center text-sm text-fg-muted">
              Loading preview…
            </div>
          }
        >
          <PreviewComponent values={settings} />
        </Suspense>
      }
      code={playground.code(settings, importCode)}
      reset={reset}
      changed={changed}
    >
      {controls.map((control) => {
        if (control.when && !control.when(settings)) {
          return null;
        }

        const value = settings[control.name] ?? defaults[control.name];
        const fieldId = `${id}-${control.name}`;

        if (control.type === "boolean") {
          return (
            <Switch
              key={control.name}
              label={control.label}
              checked={value === "true"}
              onChange={(next) => setSetting(control, String(next))}
              className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2"
            />
          );
        }

        if (control.type === "select") {
          return (
            <div key={control.name} className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
              <label htmlFor={fieldId} className="text-xs font-medium text-fg-muted">
                {control.label}
              </label>
              <Select
                id={fieldId}
                title={control.label}
                value={value}
                onValueChange={(next) => setSetting(control, next)}
              >
                {control.options.map(([optValue, optLabel]) => (
                  <SelectItem key={optValue} value={optValue}>
                    {optLabel}
                  </SelectItem>
                ))}
              </Select>
            </div>
          );
        }

        if (control.type === "range") {
          return (
            <div key={control.name} className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
              <label htmlFor={fieldId} className="text-xs font-medium text-fg-muted">
                {control.label}
              </label>
              <Slider
                id={fieldId}
                ariaLabel={control.label}
                min={control.min}
                max={control.max}
                step={control.step}
                height={34}
                restHeight={8}
                bars={24}
                showValue
                value={Number(value)}
                onChange={(next) => setSetting(control, String(next))}
              />
            </div>
          );
        }

        if (control.type === "color") {
          return (
            <PlaygroundColorInput
              key={control.name}
              id={fieldId}
              label={control.label}
              value={value}
              onChange={(next) => setSetting(control, next)}
            />
          );
        }

        return (
          <label key={control.name} htmlFor={fieldId} className="flex flex-col gap-2 text-sm">
            <span className="font-medium text-fg">{control.label}</span>
            <input
              id={fieldId}
              type="text"
              value={value}
              onChange={(event) => setSetting(control, event.target.value)}
              className="min-h-10 rounded-md border border-border bg-subtle px-3 py-1.5 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>
        );
      })}
    </ComponentPlayground>
  );
}
