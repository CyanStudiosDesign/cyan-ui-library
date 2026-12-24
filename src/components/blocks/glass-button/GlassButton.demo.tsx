"use client";

import { GlassButton } from "./GlassButton";

export { GlassButtonPreview } from "@/registry/previews/glass-button/GlassButtonPreview";

export function GlassButtonVariations() {
  return (
    <div className="flex w-full flex-col items-center gap-6 rounded-radius border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton material="clear">Clear</GlassButton>
        <GlassButton material="clear" color="#6366f1" tint={0.35}>
          Clear Indigo
        </GlassButton>
        <GlassButton material="tinted" color="#0284c7">
          Tinted Sky
        </GlassButton>
        <GlassButton material="tinted" color="#e11d48">
          Tinted Rose
        </GlassButton>
        <GlassButton material="tinted" color="#059669">
          Tinted Emerald
        </GlassButton>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton size="sm">Small</GlassButton>
        <GlassButton size="md">Medium</GlassButton>
        <GlassButton size="lg">Large</GlassButton>
        <GlassButton size="xl">Extra Large</GlassButton>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton interaction="drag">Pointer Drag</GlassButton>
        <GlassButton interaction="follow">Pointer Follow</GlassButton>
        <GlassButton interaction="static">Static Light</GlassButton>
      </div>
    </div>
  );
}
