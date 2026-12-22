"use client";

import { useRef, useState } from "react";
import { GlassButton, type GlassButtonProps } from "./GlassButton";
import { GlassMergeGroup } from "@/lib/GlassMergeGroup";

type GlassDemoProps = Pick<GlassButtonProps,
  "size" | "material" | "pull" | "tempo" | "refraction" | "frost" | "reflection" | "smoothness" | "color" | "highlightColor"
> & { imageLens?: boolean; mergeDistance?: number };

const image = "/studio.jpg";

export default function GlassDemo({ material = "clear", imageLens = true, mergeDistance, ...props }: GlassDemoProps = {}) {
  const [saved, setSaved] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={backdropRef}
      className="grid min-h-52 w-full max-w-md place-items-center overflow-hidden rounded-radius bg-surface bg-cover bg-center p-6 ring-1 ring-border"
      style={{ backgroundImage: `url(${image})` }}
    >
      <GlassMergeGroup mergeDistance={mergeDistance} className="flex flex-wrap items-center justify-center gap-[18px]">
        <GlassButton
          {...props}
          src={imageLens ? image : undefined}
          backdropRef={backdropRef}
          tint={.38}
          material={material}
          onClick={() => setSaved((current) => !current)}
        >
          {saved ? "Saved" : "Save changes"}
        </GlassButton>
        <GlassButton
          {...props}
          tint={.38}
          material={material}
          onClick={() => setSaved(false)}
        >
          Reset
        </GlassButton>
      </GlassMergeGroup>
    </div>
  );
}
