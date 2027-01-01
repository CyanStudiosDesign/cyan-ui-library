"use client";

import type { SoundProfile } from "@/lib/sound-engine";
import { Like, type LikeEffect } from "./LikeButton";

export function Playground({ values }: { values: Record<string, string> }) {
  const showCount = values.showCount === "true";
  const start = Number(values.start ?? "1299");
  const effect = (values.effect || "Bloom") as LikeEffect;
  const burst = Number(values.burst ?? "50");
  const color = values.color || "Red";
  const corner = Number(values.corner ?? "22");
  const sound = (values.sound as SoundProfile) || "hush";

  return (
    <div className="flex min-h-[140px] w-full items-center justify-center p-6">
      <Like
        showCount={showCount}
        start={Number.isFinite(start) ? start : 1299}
        effect={effect}
        burst={Number.isFinite(burst) ? burst : 50}
        color={color}
        corner={Number.isFinite(corner) ? corner : 22}
        sound={sound}
        volume={0.2}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex min-h-[120px] w-full items-center justify-center p-4">
      <Like showCount={false} effect="Bloom" />
    </div>
  );
}
