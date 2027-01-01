"use client";

import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { GlassLayer } from "./glass-layer";
import {
  isFluidGlassPreset,
  resolveGlassPreset,
  type FluidGlassOption,
  type GlassPresetConfig,
  type GlassVariant,
} from "./presets";

/**
 * Shared optical props for any component that wants to layer Fluid Glass refraction
 * (`prism-warp`, `deep-dome`, `clear-crystal`, `frost-veil`, or `none`) over live UI.
 */
export interface FluidGlassEffectProps {
  /** Fluid Glass material preset, or `"none"` to disable glass rendering. */
  variant?: FluidGlassOption;
  /** Bevel width as a fraction of the shorter side (0.01..0.5). */
  bevel?: number;
  /** Rim displacement pull as a fraction of the shorter side (0..0.45). */
  displacement?: number;
  /** Pre-displacement Gaussian blur sigma as a fraction of the shorter side (0..0.25). */
  blur?: number;
  /** Symmetric R/B chromatic dispersion scale applied inside displaced bevels. */
  dispersion?: number;
  /** Veil tint opacity applied after displacement (0..1). */
  tint?: number;
  /** Veil tint color (CSS color string). */
  tintColor?: string;
  /** Directional ~1px bright specular rim highlight intensity (0..1.5). */
  rim?: number;
  /** Outer contact and drop shadow intensity (0..1). */
  shadow?: number;
  /** Corner roundness as a fraction of shorter side (`0..0.5`). Omit to match host CSS radius. */
  roundness?: number;
  /** Alias for `roundness` as a fraction of shorter side (`0..0.5`). */
  cornerRadius?: number;
  /** Use Apple-style continuous-curvature squircle geometry (default true). */
  squircle?: boolean;
  /** CSS selector for ancestor backdrop container sampled and refracted live. */
  backdrop?: string;
  /** Cache bounded backdrop snapshot until layout, DOM, or fonts change (default true). */
  cacheBackdrop?: boolean;
  /** Continuously re-capture DOM backdrop for video or animated content (default false). */
  live?: boolean;
  /** Disable optical updates and pointer reactivity. */
  disabled?: boolean;
}

const clampNum = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export interface ResolvedFluidGlass {
  enabled: boolean;
  activeVariant: GlassVariant | undefined;
  presetOverrides: Partial<GlassPresetConfig>;
  config: GlassPresetConfig;
  reducedTransparency: boolean;
  hasExplicitRoundness: boolean;
  /** Attributes to spread onto the positioned host container. */
  hostAttributes: {
    "data-glass-host"?: "";
    "data-glass-lens"?: "";
    "data-variant"?: GlassVariant;
    "data-glass-match-radius"?: "";
  };
  /** Fallback surface style applied when `prefers-reduced-transparency: reduce` is active. */
  fallbackStyle: CSSProperties | undefined;
}

/**
 * Resolves Fluid Glass presets, overrides, host markers, and reduced-transparency
 * fallback styling so any custom component can opt into Fluid Glass optics cleanly.
 */
export function useFluidGlass(options: FluidGlassEffectProps = {}): ResolvedFluidGlass {
  const {
    variant = "prism-warp",
    bevel,
    displacement,
    blur,
    dispersion,
    tint,
    tintColor,
    rim,
    shadow,
    roundness,
    cornerRadius,
    squircle,
  } = options;

  const [reducedTransparency, setReducedTransparency] = useState(false);

  useEffect(() => {
    const mqTrans = window.matchMedia("(prefers-reduced-transparency: reduce)");
    const sync = () => setReducedTransparency(mqTrans.matches);
    sync();
    mqTrans.addEventListener("change", sync);
    return () => mqTrans.removeEventListener("change", sync);
  }, []);

  const enabled = isFluidGlassPreset(variant);
  const activeVariant = enabled ? variant : undefined;
  const effectiveCornerRadius = roundness ?? cornerRadius;

  const presetOverrides = useMemo<Partial<GlassPresetConfig>>(
    () => ({
      ...(bevel !== undefined ? { bevel } : {}),
      ...(displacement !== undefined ? { displacement } : {}),
      ...(blur !== undefined ? { blur } : {}),
      ...(dispersion !== undefined ? { dispersion } : {}),
      ...(tint !== undefined ? { tint } : {}),
      ...(tintColor !== undefined ? { tintColor } : {}),
      ...(rim !== undefined ? { rim } : {}),
      ...(shadow !== undefined ? { shadow } : {}),
      ...(effectiveCornerRadius !== undefined
        ? { cornerRadius: clampNum(effectiveCornerRadius, 0, 0.5) }
        : {}),
      ...(squircle !== undefined ? { squircle } : {}),
    }),
    [
      bevel,
      displacement,
      blur,
      dispersion,
      tint,
      tintColor,
      rim,
      shadow,
      effectiveCornerRadius,
      squircle,
    ],
  );

  const config = useMemo(
    () => resolveGlassPreset(activeVariant ?? "prism-warp", presetOverrides),
    [activeVariant, presetOverrides],
  );

  return {
    enabled,
    activeVariant,
    presetOverrides,
    config,
    reducedTransparency,
    hasExplicitRoundness: effectiveCornerRadius !== undefined,
    hostAttributes: enabled
      ? {
          "data-glass-host": "",
          "data-glass-lens": "",
          "data-variant": activeVariant,
          ...(effectiveCornerRadius === undefined ? { "data-glass-match-radius": "" } : {}),
        }
      : {},
    fallbackStyle:
      enabled && reducedTransparency
        ? {
            backgroundColor: "rgba(28, 30, 36, 0.92)",
            border: "1px solid rgba(255, 255, 255, 0.22)",
          }
        : undefined,
  };
}

/**
 * Drop-in optical shader layer to place inside any `data-glass-host` component.
 * Renders nothing when `variant` is `"none"`.
 */
export function FluidGlassEffect(
  props: FluidGlassEffectProps & { resolved?: ResolvedFluidGlass },
) {
  const internalResolved = useFluidGlass(props);
  const resolved = props.resolved ?? internalResolved;
  const { backdrop, cacheBackdrop = true, live = false, disabled = false } = props;

  if (!resolved.enabled || !resolved.activeVariant) {
    return null;
  }

  return (
    <GlassLayer
      material="clear"
      variant={resolved.activeVariant}
      presetOverrides={resolved.presetOverrides}
      tint={resolved.config.tint}
      backdrop={backdrop}
      cacheBackdrop={cacheBackdrop}
      live={live}
      pull={false}
      swell={false}
      disabled={disabled}
    />
  );
}

export interface FluidSurfaceProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children">,
    FluidGlassEffectProps {
  /** Fallback surface classes applied when `variant` is `"none"`. */
  fallbackClassName?: string;
  children?: ReactNode;
}

/**
 * Ready-to-use Fluid Glass container wrapper that adds live optical refraction to any
 * component or layout section, falling back gracefully when `variant="none"`.
 */
export const FluidSurface = forwardRef<HTMLDivElement, FluidSurfaceProps>(
  function FluidSurface(
    {
      variant = "prism-warp",
      bevel,
      displacement,
      blur,
      dispersion,
      tint,
      tintColor,
      rim,
      shadow,
      roundness,
      cornerRadius,
      squircle,
      backdrop,
      cacheBackdrop = true,
      live = false,
      disabled = false,
      fallbackClassName = "border border-border bg-surface text-fg shadow-sm",
      className,
      style,
      children,
      ...rest
    },
    forwardedRef,
  ) {
    const resolved = useFluidGlass({
      variant,
      bevel,
      displacement,
      blur,
      dispersion,
      tint,
      tintColor,
      rim,
      shadow,
      roundness,
      cornerRadius,
      squircle,
    });

    return (
      <div
        ref={forwardedRef}
        {...resolved.hostAttributes}
        className={cn(
          "relative",
          !resolved.enabled && fallbackClassName,
          className,
        )}
        style={{
          ...(resolved.enabled
            ? { backgroundColor: "transparent", ...resolved.fallbackStyle }
            : undefined),
          ...style,
        }}
        {...rest}
      >
        <FluidGlassEffect
          resolved={resolved}
          variant={variant}
          backdrop={backdrop}
          cacheBackdrop={cacheBackdrop}
          live={live}
          disabled={disabled}
        />
        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    );
  },
);
