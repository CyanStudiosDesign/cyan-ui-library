"use client";

import { useId } from "react";
import { Select, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { TerminalPlayPreview } from "@/registry/previews/terminal-play/TerminalPlayPreview";
import { ComponentPlayground, usePlaygroundSettings } from "./ComponentPlayground";

const defaults = { chrome: "window", theme: "auto", loop: "false" };
const controls = [
  { name: "chrome", label: "Window frame", options: [["window", "Window"], ["minimal", "Minimal"], ["none", "None"]] },
  { name: "theme", label: "Theme", options: [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]] },
  { name: "loop", label: "Loop playback" },
] as const;

export function TerminalPlayPlayground({ importCode }: { importCode: string }) {
  const id = useId();
  const { settings, setSetting, reset, changed } = usePlaygroundSettings(defaults, controls, (control, value) => {
    if ("options" in control) return control.options.some(([option]) => option === value) ? value : defaults[control.name];
    return String(value === "true");
  });
  const chrome = settings.chrome === "minimal" || settings.chrome === "none" ? settings.chrome : "window";
  const theme = settings.theme === "light" || settings.theme === "dark" ? settings.theme : "auto";
  const loop = settings.loop === "true";

  return (
    <ComponentPlayground title="TerminalPlay" preview={<TerminalPlayPreview chrome={chrome} theme={theme} loop={loop} />}
      code={`${importCode}\n\n<TerminalPlay chrome="${chrome}" theme="${theme}" loop={${loop}} />`} reset={reset} changed={changed}>
      {controls.map((control) => "options" in control ? (
        <div key={control.name} className="flex min-w-0 flex-col gap-1.5 rounded-md bg-subtle px-3 py-2.5">
          <label htmlFor={`${id}-${control.name}`} className="text-xs font-medium text-fg-muted">{control.label}</label>
          <Select id={`${id}-${control.name}`} title={control.label} value={settings[control.name]} onValueChange={(value) => setSetting(control, value)}>
            {control.options.map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
          </Select>
        </div>
      ) : (
        <Switch key={control.name} label={control.label} checked={loop} onChange={(value) => setSetting(control, String(value))}
          className="min-h-11 flex-row-reverse justify-between rounded-md bg-subtle px-3 py-2" />
      ))}
    </ComponentPlayground>
  );
}
