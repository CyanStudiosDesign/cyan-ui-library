"use client";

import { useState } from "react";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import {
  FLUID_GLASS_OPTIONS,
  GLASS_PRESETS,
  isFluidGlassPreset,
  type FluidGlassOption,
  type GlassVariant,
} from "@/lib/liquid-glass";
import { cn } from "@/lib/cn";
import {
  FluidCard,
  FluidCardContent,
  FluidCardDescription,
  FluidCardFooter,
  FluidCardHeader,
  FluidCardTitle,
  type FluidCardSize,
} from "./FluidCard";

type SceneId = "prism" | "organic" | "crystal" | "frost";

interface SceneMeta {
  id: SceneId;
  image: string;
  headlineTop: string;
  headlineBottom: string;
  darkScene: boolean;
  bgColor: string;
  eyebrow: string;
  title: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
}

const SCENES: Record<SceneId, SceneMeta> = {
  prism: {
    id: "prism",
    image: "/images/liquid-glass/prism-scene.jpg",
    headlineTop: "optic",
    headlineBottom: "surface",
    darkScene: true,
    bgColor: "#040406",
    eyebrow: "Prism Warp",
    title: "Spectral Edge Refraction",
    summary: "Splits high-contrast backdrop typography into red-cyan bevel fringes while keeping card copy sharp.",
    metricLabel: "Dispersion",
    metricValue: "±15%",
  },
  organic: {
    id: "organic",
    image: "/images/liquid-glass/organic-scene.jpg",
    headlineTop: "deep",
    headlineBottom: "depth",
    darkScene: true,
    bgColor: "#081820",
    eyebrow: "Deep Dome",
    title: "Thick Frosted Optics",
    summary: "Pre-displacement blur softens background noise while preserving strong perimeter lens curvature.",
    metricLabel: "Optical Blur",
    metricValue: "0.09x",
  },
  crystal: {
    id: "crystal",
    image: "/images/liquid-glass/crystal-scene.jpg",
    headlineTop: "clear",
    headlineBottom: "index",
    darkScene: false,
    bgColor: "#c8b8a4",
    eyebrow: "Clear Crystal",
    title: "Unblurred Bevel Cut",
    summary: "Zero blur in the middle with high-IOR edge compression that mirrors bright highlights cleanly.",
    metricLabel: "Bevel Pull",
    metricValue: "0.20x",
  },
  frost: {
    id: "frost",
    image: "/images/liquid-glass/frost-scene.jpg",
    headlineTop: "frost",
    headlineBottom: "layer",
    darkScene: true,
    bgColor: "#14222c",
    eyebrow: "Frost Veil",
    title: "Balanced Everyday Veil",
    summary: "Gentle milky veil and light diffusion designed for readable dashboards, cards, and overlays.",
    metricLabel: "Veil Tint",
    metricValue: "10%",
  },
};

const VARIANT_DEFAULT_SCENE: Record<FluidGlassOption, SceneId> = {
  "prism-warp": "prism",
  "deep-dome": "organic",
  "clear-crystal": "crystal",
  "frost-veil": "frost",
  none: "prism",
};

function CardStage({
  variant,
  sceneId,
  roundness,
  size = "md",
  overrides,
  compact = false,
  className,
}: {
  variant: FluidGlassOption;
  sceneId: SceneId;
  roundness?: number;
  size?: FluidCardSize;
  overrides?: {
    bevel?: number;
    displacement?: number;
    blur?: number;
    dispersion?: number;
    tint?: number;
    rim?: number;
    shadow?: number;
    squircle?: boolean;
  };
  compact?: boolean;
  className?: string;
}) {
  const scene = SCENES[sceneId];
  const isNone = variant === "none";
  const optionLabel =
    FLUID_GLASS_OPTIONS.find((opt) => opt.id === variant)?.label ?? "Prism Warp";

  const cardTextClass = isNone
    ? "text-fg"
    : scene.darkScene
      ? "text-white"
      : "text-zinc-950";

  const pillClass = isNone
    ? "border-border bg-subtle text-fg-muted"
    : scene.darkScene
      ? "border-white/20 bg-white/10 text-white/90"
      : "border-zinc-900/15 bg-white/45 text-zinc-900";

  const buttonClass = isNone
    ? "bg-fg text-canvas"
    : scene.darkScene
      ? "bg-white text-zinc-950"
      : "bg-zinc-950 text-white";

  return (
    <div
      className={cn(
        "fluid-card-stage relative flex w-full items-center justify-center overflow-hidden rounded-xl p-5 sm:p-7",
        className,
      )}
      style={{ backgroundColor: scene.bgColor }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={scene.image}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 size-full select-none object-cover object-center"
      />

      {scene.id !== "crystal" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0) 72%)",
          }}
        />
      )}

      {/* High-contrast backdrop display typography crossing behind the card bevels */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-between text-center leading-[0.84] tracking-[-0.04em] text-white/95",
          compact
            ? "py-6 text-[48px] sm:text-[58px]"
            : "py-6 sm:py-8 text-[68px] sm:text-[88px]",
          scene.id === "frost" ? "font-medium" : "font-bold",
        )}
      >
        <span>{scene.headlineTop}</span>
        <span>{scene.headlineBottom}</span>
      </div>

      <FluidCard
        variant={variant}
        backdrop=".fluid-card-stage"
        roundness={roundness}
        size={size}
        {...overrides}
        className={cn(
          "relative z-10 w-full max-w-[340px]",
          cardTextClass,
        )}
      >
        <FluidCardHeader>
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                pillClass,
              )}
            >
              <Sparkles className="size-3" />
              {optionLabel}
            </span>
            <Layers className="size-4 opacity-70" />
          </div>
          <FluidCardTitle className="pt-1">{scene.title}</FluidCardTitle>
          <FluidCardDescription
            className={
              isNone
                ? undefined
                : scene.darkScene
                  ? "text-white/75"
                  : "text-zinc-900/80"
            }
          >
            {scene.summary}
          </FluidCardDescription>
        </FluidCardHeader>

        <FluidCardContent>
          <div
            className={cn(
              "flex items-center justify-between rounded-xl px-3 py-2 text-xs",
              isNone
                ? "bg-subtle/70 text-fg"
                : scene.darkScene
                  ? "bg-black/25 text-white"
                  : "bg-white/40 text-zinc-950",
            )}
          >
            <span className="opacity-75">{scene.metricLabel}</span>
            <span className="font-mono font-semibold">{scene.metricValue}</span>
          </div>
        </FluidCardContent>

        <FluidCardFooter>
          <span className="text-[11px] font-mono opacity-75">
            variant=&quot;{variant}&quot;
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
              buttonClass,
            )}
          >
            Inspect
            <ArrowUpRight className="size-3.5" />
          </span>
        </FluidCardFooter>
      </FluidCard>
    </div>
  );
}

export function DefaultPreview() {
  const [variant, setVariant] = useState<FluidGlassOption>("frost-veil");
  const sceneId = VARIANT_DEFAULT_SCENE[variant];

  return (
    <div className="flex w-full flex-col gap-3">
      <CardStage
        variant={variant}
        sceneId={sceneId}
        roundness={0.12}
        className="min-h-[420px] md:min-h-[500px]"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {FLUID_GLASS_OPTIONS.map((option) => {
            const active = option.id === variant;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setVariant(option.id)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-fg text-canvas"
                    : "bg-subtle text-fg-muted hover:text-fg",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-fg-subtle">
          Reusable Fluid Glass preset or solid fallback
        </span>
      </div>
    </div>
  );
}

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (
    FLUID_GLASS_OPTIONS.some((o) => o.id === values.variant)
      ? values.variant
      : "frost-veil"
  ) as FluidGlassOption;

  const sceneId =
    values.scene && values.scene !== "auto" && values.scene in SCENES
      ? (values.scene as SceneId)
      : VARIANT_DEFAULT_SCENE[variant];

  const size = (
    values.size === "sm" || values.size === "md" || values.size === "lg"
      ? values.size
      : "md"
  ) as FluidCardSize;

  const activePresetKey: GlassVariant = isFluidGlassPreset(variant)
    ? variant
    : "prism-warp";
  const defaults = GLASS_PRESETS[activePresetKey];
  const custom = values.custom === "true";

  const num = (k: string, fallback: number) => {
    const v = Number(values[k]);
    return Number.isFinite(v) ? v : fallback;
  };

  const overrides = custom
    ? {
        bevel: num("bevel", defaults.bevel),
        displacement: num("displacement", defaults.displacement),
        blur: num("blur", defaults.blur),
        dispersion: num("dispersion", defaults.dispersion),
        tint: num("tint", defaults.tint),
        rim: num("rim", defaults.rim),
        shadow: num("shadow", defaults.shadow),
        squircle: values.squircle !== "false",
      }
    : undefined;

  return (
    <div className="flex w-full max-w-[660px] flex-col gap-3">
      <CardStage
        variant={variant}
        sceneId={sceneId}
        roundness={num("roundness", 0.12)}
        size={size}
        overrides={overrides}
        className="aspect-[5/4] min-h-[380px] max-h-[520px]"
      />
      <div className="flex items-center justify-between px-1 text-xs text-fg-subtle">
        <span>
          Fluid Glass: <strong className="font-medium text-fg">{variant}</strong> · Scene:{" "}
          <strong className="font-medium text-fg">{sceneId}</strong>
        </span>
      </div>
    </div>
  );
}

export function FluidCardVariants() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
      {FLUID_GLASS_OPTIONS.map((option) => (
        <div
          key={option.id}
          className={cn(
            "flex flex-col gap-2 rounded-radius border border-border bg-surface p-3",
            option.id === "none" && "md:col-span-2",
          )}
        >
          <CardStage
            variant={option.id}
            sceneId={VARIANT_DEFAULT_SCENE[option.id]}
            roundness={0.12}
            size="sm"
            compact
            className="min-h-[310px]"
          />
          <div className="flex items-center justify-between px-1 text-xs">
            <span className="font-medium text-fg">{option.label}</span>
            <span className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-fg-muted">
              variant=&quot;{option.id}&quot;
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
