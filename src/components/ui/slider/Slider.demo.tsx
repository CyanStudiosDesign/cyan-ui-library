"use client";

import type { SoundProfile } from "@/lib/sound-engine";
import { Slider } from "./Slider";

export { SliderPreview } from "@/registry/previews/slider/SliderPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const sound = (values.sound as SoundProfile) || "hush";

  return (
    <div className="w-full max-w-sm">
      <Slider
        ariaLabel="Volume"
        defaultValue={54}
        gap={Number(values.gap ?? 4)}
        height={Number(values.height ?? 56)}
        bars={Number(values.bars ?? 32)}
        showValue={values.showValue !== "false"}
        sound={sound}
        volume={0.2}
        disabled={values.disabled === "true"}
      />
    </div>
  );
}
