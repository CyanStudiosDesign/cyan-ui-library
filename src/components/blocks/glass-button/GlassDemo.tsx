"use client";

import { useState } from "react";
import { GlassButton, type GlassButtonProps } from "./GlassButton";

type GlassDemoProps = Pick<GlassButtonProps, "size" | "material" | "pull" | "tempo">;

export default function GlassDemo({ material = "clear", ...props }: GlassDemoProps = {}) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="grid min-h-52 w-full max-w-md place-items-center rounded-radius border border-border bg-linear-to-br from-[#081524] via-[#265779] to-[#152735] p-6">
      <GlassButton
        {...props}
        material={material}
        className={material === "tinted" ? "bg-primary text-primary-fg" : undefined}
        onClick={() => setSaved((current) => !current)}
      >
        {saved ? "Saved" : "Save changes"}
      </GlassButton>
    </div>
  );
}
