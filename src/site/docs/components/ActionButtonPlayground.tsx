"use client";

import { useId } from "react";
import { Select, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ActionButtonPreview } from "@/registry/previews/action-button/ActionButtonPreview";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = { size: "lg", material: "tinted", fail: "false" };
const controls = [
  { name: "size", label: "Size", options: [["sm", "Small"], ["md", "Medium"], ["lg", "Large"]] },
  { name: "material", label: "Material", options: [["tinted", "Tinted"], ["clear", "Clear"]] },
  { name: "fail", label: "Simulate failure" },
] as const;

export function ActionButtonPlayground({ importCode }: { importCode: string }) {
  const id = useId();
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, (control, value) => {
    if ("options" in control) return control.options.some(([option]) => option === value) ? value : defaults[control.name];
    return value === "true" || value === "false" ? value : defaults[control.name];
  });
  const size = settings.size === "sm" || settings.size === "md" ? settings.size : "lg";
  const material = settings.material === "clear" ? "clear" : "tinted";
  const fail = settings.fail === "true";

  return (
    <ComponentPlayground title="Action Button"
      preview={<ActionButtonPreview size={size} material={material} fail={fail} />}
      code={`"use client";

${importCode}

export function DeployButton() {
  return (
    <ActionButton
      size="${size}"
      material="${material}"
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
      {controls.map((control) => "options" in control ? (
        <div key={control.name} className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
          <label htmlFor={`${id}-${control.name}`} className="text-xs font-medium text-fg-muted">{control.label}</label>
          <Select id={`${id}-${control.name}`} title={control.label} value={settings[control.name]} onValueChange={(value) => setSetting(control, value)}>
            {control.options.map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
          </Select>
        </div>
      ) : (
        <Switch key={control.name} label={control.label} checked={settings[control.name] === "true"}
          onChange={(value) => setSetting(control, String(value))}
          className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2"
        />
      ))}
    </ComponentPlayground>
  );
}
