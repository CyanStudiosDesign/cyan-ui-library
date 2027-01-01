"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  GLASS_PRESETS,
  GLASS_PRESET_LIST,
  type GlassVariant,
} from "@/lib/liquid-glass";
import { FluidGlass, type FluidGlassPosition } from "./FluidGlass";
import { cn } from "@/lib/cn";

export type SceneId = "prism" | "organic" | "crystal" | "frost";

interface SceneConfig {
  id: SceneId;
  preset: GlassVariant;
  image: string;
  brand: string;
  nav: readonly [string, string, string];
  cta: string;
  line1: string;
  line2: string;
  footerLeft: string;
  footerRight: string;
  darkUi: boolean;
  serif?: boolean;
  barBehindTitle?: boolean;
  bgColor: string;
}

const SCENES: Record<SceneId, SceneConfig> = {
  prism: {
    id: "prism",
    preset: "prism-warp",
    image: "/images/liquid-glass/prism-scene.jpg",
    brand: "SPECTRA",
    nav: ["Optics", "Exhibits", "Studio"],
    cta: "Explore",
    line1: "optic",
    line2: "warp",
    footerLeft: "Wave 01 — 04",
    footerRight: "Refraction Lab",
    darkUi: true,
    bgColor: "#040406",
  },
  organic: {
    id: "organic",
    preset: "deep-dome",
    image: "/images/liquid-glass/organic-scene.jpg",
    brand: "PELAGIC",
    nav: ["Depths", "Atlas", "Notes"],
    cta: "Archive",
    line1: "deep",
    line2: "dome",
    footerLeft: "Zone 2,400m",
    footerRight: "Sector -2",
    darkUi: true,
    serif: true,
    bgColor: "#081820",
  },
  crystal: {
    id: "crystal",
    preset: "clear-crystal",
    image: "/images/liquid-glass/crystal-scene.jpg",
    brand: "SILICA",
    nav: ["Facets", "Light", "Index"],
    cta: "Index",
    line1: "clear",
    line2: "crystal",
    footerLeft: "Travertine Study",
    footerRight: "IOR 1.54",
    darkUi: false,
    barBehindTitle: true,
    bgColor: "#c8b8a4",
  },
  frost: {
    id: "frost",
    preset: "frost-veil",
    image: "/images/liquid-glass/frost-scene.jpg",
    brand: "NORD",
    nav: ["Cabins", "Trail", "Field"],
    cta: "Field Log",
    line1: "frost",
    line2: "veil",
    footerLeft: "Temp -14 C",
    footerRight: "Arctic Edge",
    darkUi: true,
    serif: true,
    bgColor: "#14222c",
  },
};

const VARIANT_TO_SCENE: Record<GlassVariant, SceneId> = {
  "prism-warp": "prism",
  "deep-dome": "organic",
  "clear-crystal": "crystal",
  "frost-veil": "frost",
};

function HeroStage({
  scene,
  variant,
  overrides,
  handle = false,
  sizeFraction = 0.3,
  initialFraction = { x: 0.14, y: -0.07 },
  position,
  onPositionChange,
  compact = false,
  className,
}: {
  scene: SceneConfig;
  variant: GlassVariant;
  overrides?: {
    bevel?: number;
    displacement?: number;
    blur?: number;
    dispersion?: number;
    tint?: number;
    rim?: number;
    shadow?: number;
    roundness?: number;
    squircle?: boolean;
  };
  handle?: boolean;
  sizeFraction?: number;
  initialFraction?: FluidGlassPosition;
  position?: FluidGlassPosition;
  onPositionChange?: (pos: FluidGlassPosition) => void;
  compact?: boolean;
  className?: string;
}) {
  const navTone = scene.darkUi ? "text-white/80" : "text-zinc-900/75";
  const brandTone = scene.darkUi ? "text-white" : "text-zinc-900";
  const ctaTone = scene.darkUi
    ? "bg-white text-zinc-950"
    : "bg-zinc-950 text-white";

  return (
    <div
      className={cn(
        "fluid-glass-stage relative flex w-full items-center justify-center overflow-hidden rounded-xl",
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
              "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0) 68%)",
          }}
        />
      )}

      {/* Chrome: Header */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between",
          compact ? "px-4 py-3 text-[10px]" : "px-5 py-4 text-xs",
        )}
      >
        <span className={cn("font-semibold tracking-[0.18em]", brandTone)}>
          {scene.brand}
        </span>
        <div className={cn("hidden items-center gap-4 sm:flex", navTone)}>
          <span>{scene.nav[0]}</span>
          <span>{scene.nav[1]}</span>
          <span>{scene.nav[2]}</span>
        </div>
        <span
          className={cn(
            "rounded-full font-medium",
            compact ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-[11px]",
            ctaTone,
          )}
        >
          {scene.cta}
        </span>
      </div>

      {/* Center Display Headline (captured & refracted live by DOM snapshot) */}
      <div className="pointer-events-none relative z-0 flex select-none flex-col items-center justify-center text-center">
        <div
          className={cn(
            "flex flex-col items-center leading-[0.88] tracking-[-0.04em] text-white",
            compact
              ? "text-[42px] sm:text-[52px]"
              : "text-[62px] sm:text-[78px] md:text-[88px]",
            scene.id === "frost" ? "font-medium" : "font-bold",
          )}
          style={{
            fontFamily: scene.serif
              ? 'Georgia, "Times New Roman", serif'
              : undefined,
          }}
        >
          <span>{scene.line1}</span>
          <span>{scene.line2}</span>
        </div>
      </div>

      {/* Chrome: Footer */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between",
          compact ? "px-4 py-3 text-[10px]" : "px-5 py-4 text-[11px]",
          navTone,
        )}
      >
        <span>{scene.footerLeft}</span>
        <span>{scene.footerRight}</span>
      </div>

      {/* Interactive Optical Material Lens */}
      <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
        <div className="pointer-events-auto">
          <FluidGlass
            variant={variant}
            backdrop=".fluid-glass-stage"
            handle={handle}
            sizeFraction={sizeFraction}
            initialFraction={initialFraction}
            position={position}
            onPositionChange={onPositionChange}
            {...overrides}
          />
        </div>
      </div>
    </div>
  );
}

export function DefaultPreview() {
  const [variant, setVariant] = useState<GlassVariant>("prism-warp");
  const scene = SCENES[VARIANT_TO_SCENE[variant]];

  return (
    <div className="flex w-full flex-col gap-3">
      <HeroStage
        scene={scene}
        variant={variant}
        handle={false}
        className="h-[460px] md:h-[580px]"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {GLASS_PRESET_LIST.map((preset) => {
            const active = preset.id === variant;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setVariant(preset.id)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "bg-fg text-canvas"
                    : "bg-subtle text-fg-muted hover:text-fg",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-fg-subtle">
          Drag lens or use arrow keys
        </span>
      </div>
    </div>
  );
}

export function Playground({ values }: { values: Record<string, string> }) {
  const variant = (
    GLASS_PRESET_LIST.some((p) => p.id === values.variant)
      ? values.variant
      : "prism-warp"
  ) as GlassVariant;
  const sceneKey =
    values.scene && values.scene !== "auto" && values.scene in SCENES
      ? (values.scene as SceneId)
      : VARIANT_TO_SCENE[variant];
  const scene = SCENES[sceneKey];

  const custom = values.custom === "true";
  const defaults = GLASS_PRESETS[variant];
  const num = (k: string, fallback: number) => {
    const v = Number(values[k]);
    return Number.isFinite(v) ? v : fallback;
  };

  const overrides = {
    roundness: num("roundness", defaults.cornerRadius),
    ...(custom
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
      : {}),
  };

  const [pos, setPos] = useState<FluidGlassPosition | undefined>(undefined);

  return (
    <div className="flex w-full max-w-[660px] flex-col gap-3">
      <HeroStage
        scene={scene}
        variant={variant}
        overrides={overrides}
        handle={values.handle === "true"}
        sizeFraction={num("sizeFraction", 0.3)}
        position={pos}
        onPositionChange={setPos}
        className="aspect-[5/4] min-h-[380px] max-h-[520px]"
      />
      <div className="flex items-center justify-between text-xs text-fg-subtle">
        <span>
          Preset: <strong className="font-medium text-fg">{variant}</strong> ·
          Backdrop: <strong className="font-medium text-fg">{scene.id}</strong>
        </span>
        <button
          type="button"
          onClick={() => setPos({ x: 75, y: -32 })}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-subtle px-2.5 py-1 text-[11px] font-medium text-fg-muted hover:text-fg"
        >
          <RotateCcw className="size-3" />
          Recenter
        </button>
      </div>
    </div>
  );
}

export function FluidGlassMatrix() {
  return (
    <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
      {GLASS_PRESET_LIST.map((preset) => {
        const scene = SCENES[VARIANT_TO_SCENE[preset.id]];
        return (
          <div
            key={preset.id}
            className="flex flex-col gap-2.5 rounded-radius border border-border bg-surface p-3"
          >
            <HeroStage
              scene={scene}
              variant={preset.id}
              handle={false}
              compact
              className="aspect-square"
            />
            <div className="flex items-center justify-between px-1">
              <div>
                <div className="text-sm font-medium text-fg">{preset.label}</div>
                <div className="text-xs text-fg-subtle">{preset.tagline}</div>
              </div>
              <span className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-fg-muted">
                {preset.id}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
