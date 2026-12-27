"use client";

import { Switch } from "./Switch";

export { SwitchDefaultPreview } from "@/registry/previews/switch/SwitchPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <Switch
      defaultChecked
      label={values.label || "Tactile sound"}
      speed={Number(values.speed ?? 50)}
      stretch={Number(values.stretch ?? 36)}
      pressAnimation={values.pressAnimation !== "false"}
      disabled={values.disabled === "true"}
    />
  );
}
