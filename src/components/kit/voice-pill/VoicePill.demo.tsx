"use client";

import type { SoundProfile } from "@/lib/sound-engine";
import { VoiceNote } from "./VoicePill";

export function Playground({ values }: { values: Record<string, string> }) {
  const bars = Number(values.bars ?? "28");
  const gain = Number(values.gain ?? "60");
  const bounce = Number(values.bounce ?? "40");
  const corner = Number(values.corner ?? "28");
  const sound = (values.sound as SoundProfile) || "hush";

  return (
    <div className="flex min-h-[140px] w-full items-center justify-center p-6">
      <VoiceNote
        bars={Number.isFinite(bars) ? bars : 28}
        gain={Number.isFinite(gain) ? gain : 60}
        bounce={Number.isFinite(bounce) ? bounce : 40}
        corner={Number.isFinite(corner) ? corner : 28}
        sound={sound}
        volume={0.2}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex min-h-[120px] w-full items-center justify-center p-4">
      <VoiceNote />
    </div>
  );
}
