"use client";

import { ArrowRight, Plus, X } from "lucide-react";
import { FluidButton } from "./index";
import { playSound } from "@/lib/sound-engine";

export function GlassButtonPreview() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex items-center justify-center gap-3">
        <FluidButton
          material="clear"
          size="md"
          interaction="drag"
          aria-label="Add item"
          className="!w-10 !min-w-10 !px-0 shrink-0"
          onClick={() => playSound("click")}
        >
          <Plus className="size-4" />
        </FluidButton>

        <FluidButton
          material="clear"
          size="md"
          interaction="drag"
          aria-label="Clear"
          className="!w-10 !min-w-10 !px-0 shrink-0"
          onClick={() => playSound("click")}
        >
          <X className="size-4" />
        </FluidButton>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <FluidButton
          material="clear"
          size="md"
          interaction="drag"
          onClick={() => playSound("click")}
        >
          New Chat
        </FluidButton>

        <FluidButton
          material="tinted"
          color="#e11d48"
          size="md"
          interaction="drag"
          icon={<ArrowRight className="size-4" />}
          iconPosition="end"
          onClick={() => playSound("click")}
        >
          Read More
        </FluidButton>
      </div>
    </div>
  );
}

export function Playground({ values }: { values: Record<string, string> }) {
  const material = (values.material === "clear" ? "clear" : "tinted") as
    | "clear"
    | "tinted";
  const size = (
    values.size === "sm" ||
    values.size === "md" ||
    values.size === "lg" ||
    values.size === "xl"
      ? values.size
      : "md"
  ) as "sm" | "md" | "lg" | "xl";
  const interaction = (
    values.interaction === "follow" || values.interaction === "static"
      ? values.interaction
      : "drag"
  ) as "drag" | "follow" | "static";
  const color = values.color || "#e11d48";
  const tint = Number(values.tint ?? 0.6);
  const label = values.label || "Read More";

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex items-center justify-center gap-3">
        <FluidButton
          material="clear"
          size="md"
          interaction="drag"
          aria-label="Add item"
          className="!w-10 !min-w-10 !px-0 shrink-0"
          onClick={() => playSound("click")}
        >
          <Plus className="size-4" />
        </FluidButton>

        <FluidButton
          material="clear"
          size="md"
          interaction="drag"
          aria-label="Clear"
          className="!w-10 !min-w-10 !px-0 shrink-0"
          onClick={() => playSound("click")}
        >
          <X className="size-4" />
        </FluidButton>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <FluidButton
          material="clear"
          size="md"
          interaction="drag"
          onClick={() => playSound("click")}
        >
          New Chat
        </FluidButton>

        <FluidButton
          material={material}
          color={color}
          tint={Number.isFinite(tint) ? tint : 0.6}
          size={size}
          interaction={interaction}
          icon={<ArrowRight className="size-4" />}
          iconPosition="end"
          onClick={() => playSound("click")}
        >
          {label}
        </FluidButton>
      </div>
    </div>
  );
}

export function GlassButtonVariations() {
  return (
    <div className="flex w-full flex-col items-center gap-6 rounded-radius border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <FluidButton material="clear">Clear</FluidButton>
        <FluidButton material="clear" color="#6366f1" tint={0.35}>
          Clear Indigo
        </FluidButton>
        <FluidButton material="tinted" color="#0284c7">
          Tinted Sky
        </FluidButton>
        <FluidButton material="tinted" color="#e11d48">
          Tinted Rose
        </FluidButton>
        <FluidButton material="tinted" color="#059669">
          Tinted Emerald
        </FluidButton>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <FluidButton size="sm">Small</FluidButton>
        <FluidButton size="md">Medium</FluidButton>
        <FluidButton size="lg">Large</FluidButton>
        <FluidButton size="xl">Extra Large</FluidButton>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <FluidButton interaction="drag">Pointer Drag</FluidButton>
        <FluidButton interaction="follow">Pointer Follow</FluidButton>
        <FluidButton interaction="static">Static Light</FluidButton>
      </div>
    </div>
  );
}
