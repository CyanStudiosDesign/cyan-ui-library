export type GlassVariant = "prism-warp" | "deep-dome" | "clear-crystal" | "frost-veil";

/** Selectable Fluid Glass surface preset option, or `"none"` to disable glass optics. */
export type FluidGlassOption = GlassVariant | "none";

export interface GlassPresetConfig {
  /** Bevel width as a fraction of the shorter lens side (0..0.5). */
  bevel: number;
  /** Maximum rim displacement as a fraction of the shorter lens side (0..0.5). */
  displacement: number;
  /** Pre-displacement Gaussian blur sigma as a fraction of the shorter lens side (0..0.25). */
  blur: number;
  /** Symmetric R/B chromatic dispersion scale around displacement (e.g. 0.15 = +/-15%). */
  dispersion: number;
  /** Tint veil opacity applied after displacement (0..1). */
  tint: number;
  /** CSS color for the veil tint (defaults to white `#ffffff`). */
  tintColor: string;
  /** Specular 1px rim highlight strength (0..1.5). */
  rim: number;
  /** Drop shadow intensity (0..1). */
  shadow: number;
  /** Corner radius as a fraction of the shorter lens side (0..0.5). */
  cornerRadius: number;
  /** Use continuous-curvature squircle geometry instead of a circular rounded rect. */
  squircle: boolean;
}

export interface GlassPresetMeta {
  id: GlassVariant;
  label: string;
  tagline: string;
  defaults: GlassPresetConfig;
}

export const GLASS_PRESETS: Record<GlassVariant, GlassPresetConfig> = {
  "prism-warp": {
    bevel: 0.22,
    displacement: 0.22,
    blur: 0,
    dispersion: 0.15,
    tint: 0,
    tintColor: "#ffffff",
    rim: 0.85,
    shadow: 0.08,
    cornerRadius: 0.25,
    squircle: true,
  },
  "deep-dome": {
    bevel: 0.2,
    displacement: 0.18,
    blur: 0.09,
    dispersion: 0.025,
    tint: 0.06,
    tintColor: "#ffffff",
    rim: 0.92,
    shadow: 0.28,
    cornerRadius: 0.25,
    squircle: true,
  },
  "clear-crystal": {
    bevel: 0.16,
    displacement: 0.2,
    blur: 0,
    dispersion: 0.03,
    tint: 0,
    tintColor: "#ffffff",
    rim: 0.88,
    shadow: 0.22,
    cornerRadius: 0.25,
    squircle: true,
  },
  "frost-veil": {
    bevel: 0.1,
    displacement: 0.05,
    blur: 0.03,
    dispersion: 0,
    tint: 0.1,
    tintColor: "#ffffff",
    rim: 0.86,
    shadow: 0.24,
    cornerRadius: 0.25,
    squircle: true,
  },
};

export const GLASS_PRESET_LIST: readonly GlassPresetMeta[] = [
  {
    id: "prism-warp",
    label: "Prism Warp",
    tagline: "Clear center with strong rainbow edge dispersion",
    defaults: GLASS_PRESETS["prism-warp"],
  },
  {
    id: "deep-dome",
    label: "Deep Dome",
    tagline: "Heavy optical blur with thick refracted rim band",
    defaults: GLASS_PRESETS["deep-dome"],
  },
  {
    id: "clear-crystal",
    label: "Clear Crystal",
    tagline: "Razor-sharp interior with crisp edge compression",
    defaults: GLASS_PRESETS["clear-crystal"],
  },
  {
    id: "frost-veil",
    label: "Frost Veil",
    tagline: "Soft readable frost with subtle rim bending",
    defaults: GLASS_PRESETS["frost-veil"],
  },
] as const;

export const FLUID_GLASS_OPTIONS: readonly { id: FluidGlassOption; label: string }[] = [
  { id: "prism-warp", label: "Prism Warp" },
  { id: "deep-dome", label: "Deep Dome" },
  { id: "clear-crystal", label: "Clear Crystal" },
  { id: "frost-veil", label: "Frost Veil" },
  { id: "none", label: "None" },
] as const;

export function isFluidGlassPreset(value?: FluidGlassOption): value is GlassVariant {
  return Boolean(value && value !== "none");
}

const clampNum = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Resolves a named preset plus optional parameter overrides into a clamped preset config.
 */
export function resolveGlassPreset(
  variant: GlassVariant = "prism-warp",
  overrides?: Partial<GlassPresetConfig>,
): GlassPresetConfig {
  const base = GLASS_PRESETS[variant] ?? GLASS_PRESETS["prism-warp"];
  return {
    bevel: clampNum(overrides?.bevel ?? base.bevel, 0.01, 0.5),
    displacement: clampNum(overrides?.displacement ?? base.displacement, 0, 0.45),
    blur: clampNum(overrides?.blur ?? base.blur, 0, 0.25),
    dispersion: clampNum(overrides?.dispersion ?? base.dispersion, 0, 0.4),
    tint: clampNum(overrides?.tint ?? base.tint, 0, 1),
    tintColor: overrides?.tintColor ?? base.tintColor,
    rim: clampNum(overrides?.rim ?? base.rim, 0, 1.5),
    shadow: clampNum(overrides?.shadow ?? base.shadow, 0, 1),
    cornerRadius: clampNum(overrides?.cornerRadius ?? base.cornerRadius, 0, 0.5),
    squircle: overrides?.squircle ?? base.squircle,
  };
}
