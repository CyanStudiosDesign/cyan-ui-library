"use client";

import type { SoundProfile } from "@/lib/sound-engine";
import { Switch } from "./Switch";

export { SwitchDefaultPreview } from "@/registry/previews/switch/SwitchPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const sound = (values.sound as SoundProfile) || "hush";

  return (
    <Switch
      defaultChecked
      label={values.label || "Tactile sound"}
      speed={Number(values.speed ?? 50)}
      stretch={Number(values.stretch ?? 36)}
      pressAnimation={values.pressAnimation !== "false"}
      sound={sound}
      volume={0.2}
      disabled={values.disabled === "true"}
    />
  );
}
