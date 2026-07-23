"use client";

import { useMemo, useState, type ReactNode } from "react";

// theme-builder.types.ts

// ─── Palette stops ─────────────────────────────────────────────────────────────
// All stops present in both BRAND and BASE palettes
export type PaletteStop =
  | 50
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | 950;

export type PaletteStops = Record<PaletteStop, string>;

// ─── BRAND ────────────────────────────────────────────────────────────────────
export type BrandKey =
  | "Red"
  | "Orange"
  | "Amber"
  | "Yellow"
  | "Lime"
  | "Green"
  | "Emerald"
  | "Teal"
  | "Cyan"
  | "Sky"
  | "Blue"
  | "Indigo"
  | "Violet"
  | "Purple"
  | "Fuchsia"
  | "Pink"
  | "Rose";

export interface BrandPalette {
  stops: PaletteStops;
}

export type BrandMap = Record<BrandKey, BrandPalette>;

// ─── BASE ─────────────────────────────────────────────────────────────────────
export type BaseKey = "Slate" | "Gray" | "Zinc" | "Neutral" | "Stone";

export interface BasePalette {
  desc: string;
  stops: PaletteStops;
}

export type BaseMap = Record<BaseKey, BasePalette>;

// ─── Derived base tokens (output of deriveBase()) ────────────────────────────
export interface BaseTokenSet {
  canvas: string;
  surface: string;
  subtle: string;
  inverse: string;
  disabled: string;
  border: string;
  borderDisabled: string;
  fg: string;
  fgMuted: string;
  fgSubtle: string;
  fgInverse: string;
  skelBase: string;
  skelShine: string;
}

export interface DerivedBaseTokens {
  L: BaseTokenSet; // light mode
  D: BaseTokenSet; // dark mode
}

// ─── Fonts ────────────────────────────────────────────────────────────────────
export interface FontOption {
  label: string;
  value: string; // full CSS font-family string
}

// ─── Radius presets ───────────────────────────────────────────────────────────
export type RadiusPresetLabel = "Sharp" | "Default" | "Soft" | "Rounded";

export interface RadiusPreset {
  label: RadiusPresetLabel;
  sm: string;
  md: string;
  lg: string;
  full: string;
}

// ─── Nav panels ───────────────────────────────────────────────────────────────
export type PanelKey =
  | "base"
  | "primary"
  | "secondary"
  | "font"
  | "mono"
  | "radius";

export type PreviewTab = "preview" | "code";

export interface NavItem {
  key: PanelKey;
  icon: string;
  label: string;
}

export interface PreviewTabItem {
  key: PreviewTab;
  label: string;
}

// ─── Top-level theme state ────────────────────────────────────────────────────
// Matches the useState values in the main ThemeBuilder component
export interface ThemeConfig {
  base: BaseKey;
  primary: BrandKey;
  secondary: BrandKey;
  font: string;
  monoFont: string;
  radius: RadiusPresetLabel;
}

// ─── CSS generator input (same shape as ThemeConfig) ─────────────────────────
export type GenerateCSSParams = ThemeConfig;

// ─── buildEditorVars input (subset — font not needed since it's applied separately) ──
export type BuildEditorVarsParams = Omit<ThemeConfig, "font" | "monoFont">;

// ─── Component props ──────────────────────────────────────────────────────────
export interface BrandPickerProps {
  value: BrandKey;
  onChange: (key: BrandKey) => void;
}

export interface BasePickerProps {
  value: BaseKey;
  onChange: (key: BaseKey) => void;
}

export interface FontPickerProps {
  options: FontOption[];
  value: string;
  onChange: (value: string) => void;
}

export interface RadiusPickerProps {
  value: RadiusPresetLabel;
  onChange: (label: RadiusPresetLabel) => void;
}

export interface PreviewProps {
  primary: BrandKey;
  secondary: BrandKey;
  base: BaseKey;
  font: string;
  radius: RadiusPresetLabel;
}

export interface CopyBtnProps {
  text: string;
}

export interface DownloadBtnProps {
  text: string;
}

export interface PickerRowProps {
  label: string;
  desc?: string;
  selected: boolean;
  accent: string;
  onClick: () => void;
  right?: ReactNode;
}

export interface StripProps {
  stops: PaletteStops;
}

export interface LabelProps {
  children: ReactNode;
}

// ─── Brand palettes (oklch, Tailwind v4) ──────────────────────────────────────
const BRAND: BrandMap = {
  Red: {
    stops: {
      50: "oklch(97.1% 0.013 17.38)",
      100: "oklch(93.6% 0.032 17.72)",
      200: "oklch(88.5% 0.062 18.33)",
      300: "oklch(80.8% 0.114 19.57)",
      400: "oklch(70.4% 0.191 22.18)",
      500: "oklch(63.7% 0.237 25.33)",
      600: "oklch(57.7% 0.245 27.33)",
      700: "oklch(50.5% 0.213 27.52)",
      800: "oklch(44.4% 0.177 26.13)",
      900: "oklch(39.6% 0.141 25.72)",
      950: "oklch(25.8% 0.092 26.04)",
    },
  },
  Orange: {
    stops: {
      50: "oklch(98.0% 0.016 73.68)",
      100: "oklch(95.4% 0.038 75.16)",
      200: "oklch(90.1% 0.076 70.70)",
      300: "oklch(83.7% 0.128 66.29)",
      400: "oklch(75.0% 0.183 55.93)",
      500: "oklch(70.5% 0.213 47.60)",
      600: "oklch(64.6% 0.222 41.12)",
      700: "oklch(55.3% 0.195 38.40)",
      800: "oklch(47.0% 0.157 37.30)",
      900: "oklch(40.8% 0.123 38.17)",
      950: "oklch(26.6% 0.079 36.26)",
    },
  },
  Amber: {
    stops: {
      50: "oklch(98.7% 0.022 95.28)",
      100: "oklch(96.3% 0.059 95.62)",
      200: "oklch(92.5% 0.120 95.75)",
      300: "oklch(87.9% 0.166 91.61)",
      400: "oklch(82.8% 0.189 84.43)",
      500: "oklch(76.9% 0.188 70.08)",
      600: "oklch(66.6% 0.179 58.32)",
      700: "oklch(55.5% 0.163 48.99)",
      800: "oklch(47.3% 0.137 46.20)",
      900: "oklch(41.4% 0.112 45.90)",
      950: "oklch(27.9% 0.077 45.64)",
    },
  },
  Yellow: {
    stops: {
      50: "oklch(98.7% 0.026 102.21)",
      100: "oklch(97.3% 0.071 103.19)",
      200: "oklch(94.5% 0.129 101.54)",
      300: "oklch(90.5% 0.182 98.11)",
      400: "oklch(85.2% 0.199 91.94)",
      500: "oklch(79.5% 0.184 86.05)",
      600: "oklch(68.1% 0.162 75.83)",
      700: "oklch(55.4% 0.135 66.44)",
      800: "oklch(47.6% 0.114 61.91)",
      900: "oklch(42.1% 0.095 57.71)",
      950: "oklch(28.6% 0.066 53.81)",
    },
  },
  Lime: {
    stops: {
      50: "oklch(98.6% 0.031 120.76)",
      100: "oklch(96.7% 0.067 122.33)",
      200: "oklch(93.8% 0.127 124.32)",
      300: "oklch(89.7% 0.196 126.67)",
      400: "oklch(84.1% 0.238 128.85)",
      500: "oklch(76.8% 0.233 130.85)",
      600: "oklch(64.8% 0.200 131.68)",
      700: "oklch(53.2% 0.157 131.59)",
      800: "oklch(45.3% 0.124 130.93)",
      900: "oklch(39.5% 0.101 131.06)",
      950: "oklch(26.9% 0.072 132.11)",
    },
  },
  Green: {
    stops: {
      50: "oklch(98.2% 0.018 155.83)",
      100: "oklch(96.2% 0.044 156.74)",
      200: "oklch(92.5% 0.084 155.99)",
      300: "oklch(87.1% 0.150 154.45)",
      400: "oklch(79.2% 0.209 151.71)",
      500: "oklch(72.3% 0.219 149.58)",
      600: "oklch(62.7% 0.194 149.21)",
      700: "oklch(52.7% 0.154 150.07)",
      800: "oklch(44.8% 0.119 151.33)",
      900: "oklch(39.3% 0.095 152.54)",
      950: "oklch(26.6% 0.065 152.93)",
    },
  },
  Emerald: {
    stops: {
      50: "oklch(97.9% 0.021 166.11)",
      100: "oklch(95.0% 0.052 163.05)",
      200: "oklch(90.5% 0.093 164.15)",
      300: "oklch(84.5% 0.143 164.98)",
      400: "oklch(76.5% 0.177 163.22)",
      500: "oklch(69.6% 0.170 162.48)",
      600: "oklch(59.6% 0.145 163.23)",
      700: "oklch(50.8% 0.118 165.61)",
      800: "oklch(43.2% 0.095 166.91)",
      900: "oklch(37.8% 0.077 168.94)",
      950: "oklch(26.2% 0.051 172.55)",
    },
  },
  Teal: {
    stops: {
      50: "oklch(98.4% 0.014 180.72)",
      100: "oklch(95.3% 0.051 180.80)",
      200: "oklch(91.0% 0.096 180.43)",
      300: "oklch(85.5% 0.138 181.07)",
      400: "oklch(77.7% 0.152 181.91)",
      500: "oklch(70.4% 0.140 182.50)",
      600: "oklch(60.0% 0.118 184.70)",
      700: "oklch(51.1% 0.096 186.39)",
      800: "oklch(43.7% 0.078 188.22)",
      900: "oklch(38.6% 0.063 188.41)",
      950: "oklch(27.7% 0.046 192.52)",
    },
  },
  Cyan: {
    stops: {
      50: "oklch(98.4% 0.019 200.87)",
      100: "oklch(95.6% 0.045 203.39)",
      200: "oklch(91.7% 0.080 205.04)",
      300: "oklch(86.5% 0.127 207.08)",
      400: "oklch(78.9% 0.154 211.53)",
      500: "oklch(71.5% 0.143 215.22)",
      600: "oklch(60.9% 0.126 221.72)",
      700: "oklch(52.0% 0.105 223.13)",
      800: "oklch(45.0% 0.085 224.28)",
      900: "oklch(39.8% 0.070 227.39)",
      950: "oklch(30.2% 0.056 229.69)",
    },
  },
  Sky: {
    stops: {
      50: "oklch(97.7% 0.013 236.62)",
      100: "oklch(95.1% 0.026 236.82)",
      200: "oklch(90.1% 0.058 230.90)",
      300: "oklch(82.8% 0.111 230.32)",
      400: "oklch(74.6% 0.161 232.66)",
      500: "oklch(68.5% 0.169 237.32)",
      600: "oklch(58.8% 0.158 241.97)",
      700: "oklch(50.0% 0.134 242.75)",
      800: "oklch(44.3% 0.110 240.79)",
      900: "oklch(39.1% 0.090 240.88)",
      950: "oklch(29.3% 0.066 243.16)",
    },
  },
  Blue: {
    stops: {
      50: "oklch(97.0% 0.014 254.60)",
      100: "oklch(93.2% 0.032 255.59)",
      200: "oklch(88.2% 0.059 254.13)",
      300: "oklch(80.9% 0.105 251.81)",
      400: "oklch(70.7% 0.165 254.62)",
      500: "oklch(62.3% 0.214 259.81)",
      600: "oklch(54.6% 0.245 262.88)",
      700: "oklch(48.8% 0.243 264.37)",
      800: "oklch(42.4% 0.199 265.64)",
      900: "oklch(37.9% 0.146 265.52)",
      950: "oklch(28.2% 0.091 267.94)",
    },
  },
  Indigo: {
    stops: {
      50: "oklch(96.2% 0.018 272.31)",
      100: "oklch(93.0% 0.034 272.79)",
      200: "oklch(87.0% 0.065 274.03)",
      300: "oklch(78.5% 0.115 274.71)",
      400: "oklch(67.3% 0.182 276.94)",
      500: "oklch(58.5% 0.233 277.12)",
      600: "oklch(51.1% 0.262 276.97)",
      700: "oklch(45.7% 0.240 277.02)",
      800: "oklch(39.8% 0.195 277.37)",
      900: "oklch(35.9% 0.144 278.70)",
      950: "oklch(25.7% 0.090 281.29)",
    },
  },
  Violet: {
    stops: {
      50: "oklch(96.9% 0.016 293.76)",
      100: "oklch(94.3% 0.029 294.59)",
      200: "oklch(89.4% 0.057 293.28)",
      300: "oklch(81.1% 0.111 293.57)",
      400: "oklch(70.2% 0.183 293.54)",
      500: "oklch(60.6% 0.250 292.72)",
      600: "oklch(54.1% 0.281 293.01)",
      700: "oklch(49.1% 0.270 292.58)",
      800: "oklch(43.2% 0.232 292.76)",
      900: "oklch(38.0% 0.177 292.82)",
      950: "oklch(28.3% 0.109 290.53)",
    },
  },
  Purple: {
    stops: {
      50: "oklch(97.7% 0.014 308.30)",
      100: "oklch(94.6% 0.033 307.17)",
      200: "oklch(90.2% 0.063 306.70)",
      300: "oklch(83.2% 0.119 306.38)",
      400: "oklch(72.1% 0.199 303.90)",
      500: "oklch(62.7% 0.265 303.90)",
      600: "oklch(55.8% 0.288 302.32)",
      700: "oklch(49.6% 0.265 301.93)",
      800: "oklch(43.3% 0.221 303.41)",
      900: "oklch(38.1% 0.176 304.99)",
      950: "oklch(29.1% 0.113 306.70)",
    },
  },
  Fuchsia: {
    stops: {
      50: "oklch(97.7% 0.017 320.06)",
      100: "oklch(95.2% 0.037 318.85)",
      200: "oklch(90.3% 0.076 319.62)",
      300: "oklch(83.3% 0.145 321.43)",
      400: "oklch(74.1% 0.238 322.16)",
      500: "oklch(66.7% 0.295 322.15)",
      600: "oklch(59.1% 0.293 322.90)",
      700: "oklch(51.8% 0.253 323.95)",
      800: "oklch(45.2% 0.211 324.59)",
      900: "oklch(40.1% 0.162 325.65)",
      950: "oklch(29.3% 0.107 325.64)",
    },
  },
  Pink: {
    stops: {
      50: "oklch(97.1% 0.014 343.20)",
      100: "oklch(94.8% 0.028 342.26)",
      200: "oklch(89.9% 0.061 343.23)",
      300: "oklch(82.3% 0.120 346.01)",
      400: "oklch(72.0% 0.202 349.76)",
      500: "oklch(65.6% 0.241 354.31)",
      600: "oklch(59.2% 0.249 0.58)",
      700: "oklch(52.5% 0.223 3.96)",
      800: "oklch(45.9% 0.187 3.81)",
      900: "oklch(40.8% 0.153 2.43)",
      950: "oklch(28.4% 0.109 3.91)",
    },
  },
  Rose: {
    stops: {
      50: "oklch(97.1% 0.013 17.38)",
      100: "oklch(94.1% 0.030 12.58)",
      200: "oklch(89.2% 0.058 10.00)",
      300: "oklch(81.0% 0.117 11.64)",
      400: "oklch(71.2% 0.194 13.43)",
      500: "oklch(64.5% 0.246 16.44)",
      600: "oklch(58.6% 0.253 17.58)",
      700: "oklch(51.4% 0.222 16.93)",
      800: "oklch(44.5% 0.177 15.55)",
      900: "oklch(39.4% 0.141 15.35)",
      950: "oklch(27.1% 0.105 12.09)",
    },
  },
};

// ─── Base (neutral) palettes — drive ALL surface/border/fg tokens ─────────────
// Light mapping:  canvas=50  surface=100  subtle=200  border=200  fg=900  fgMuted=500  fgSubtle=400
// Dark mapping:   canvas=950 surface=900  subtle=800  border=800  fg=50   fgMuted=400  fgSubtle=600
const BASE: BaseMap = {
  Slate: {
    desc: "Cool blue-gray",
    stops: {
      50: "oklch(98.4% 0.003 247.86)",
      100: "oklch(96.8% 0.007 247.90)",
      200: "oklch(92.9% 0.013 255.51)",
      300: "oklch(86.9% 0.022 252.89)",
      400: "oklch(70.4% 0.040 256.79)",
      500: "oklch(55.5% 0.046 257.42)",
      600: "oklch(44.6% 0.043 257.28)",
      700: "oklch(37.2% 0.044 257.29)",
      800: "oklch(27.9% 0.041 260.03)",
      900: "oklch(20.8% 0.042 265.76)",
      950: "oklch(12.9% 0.042 264.70)",
    },
  },
  Gray: {
    desc: "Neutral blue-tinted",
    stops: {
      50: "oklch(98.5% 0.002 247.84)",
      100: "oklch(96.7% 0.003 264.54)",
      200: "oklch(92.8% 0.006 264.53)",
      300: "oklch(87.2% 0.010 258.34)",
      400: "oklch(70.7% 0.022 261.32)",
      500: "oklch(55.1% 0.023 264.36)",
      600: "oklch(44.2% 0.017 285.79)",
      700: "oklch(37.3% 0.013 285.81)",
      800: "oklch(27.9% 0.009 286.32)",
      900: "oklch(21.0% 0.006 285.88)",
      950: "oklch(13.0% 0.028 261.69)",
    },
  },
  Zinc: {
    desc: "Warm gray",
    stops: {
      50: "oklch(98.5% 0.001 106.42)",
      100: "oklch(96.7% 0.001 106.42)",
      200: "oklch(92.0% 0.004 286.32)",
      300: "oklch(87.1% 0.005 56.37)",
      400: "oklch(70.8% 0.010 56.26)",
      500: "oklch(55.3% 0.013 58.07)",
      600: "oklch(44.2% 0.011 73.64)",
      700: "oklch(37.0% 0.013 67.56)",
      800: "oklch(27.4% 0.006 286.03)",
      900: "oklch(21.0% 0.006 56.04)",
      950: "oklch(14.1% 0.005 285.82)",
    },
  },
  Neutral: {
    desc: "Pure achromatic",
    stops: {
      50: "oklch(98.5% 0 0)",
      100: "oklch(97.0% 0 0)",
      200: "oklch(92.2% 0 0)",
      300: "oklch(87.0% 0 0)",
      400: "oklch(70.8% 0 0)",
      500: "oklch(55.6% 0 0)",
      600: "oklch(44.0% 0 0)",
      700: "oklch(37.1% 0 0)",
      800: "oklch(27.2% 0 0)",
      900: "oklch(20.5% 0 0)",
      950: "oklch(14.5% 0 0)",
    },
  },
  Stone: {
    desc: "Warm beige-gray",
    stops: {
      50: "oklch(98.5% 0.001 106.42)",
      100: "oklch(97.0% 0.001 106.42)",
      200: "oklch(92.3% 0.003 48.72)",
      300: "oklch(86.9% 0.005 56.37)",
      400: "oklch(70.9% 0.010 56.26)",
      500: "oklch(55.3% 0.013 58.07)",
      600: "oklch(44.4% 0.011 73.64)",
      700: "oklch(37.4% 0.010 67.56)",
      800: "oklch(27.9% 0.007 56.26)",
      900: "oklch(21.6% 0.006 56.37)",
      950: "oklch(14.7% 0.004 49.25)",
    },
  },
};

const FONTS: FontOption[] = [
  { label: "Inter", value: '"Inter", system-ui, sans-serif' },
  { label: "Geist", value: '"Geist", system-ui, sans-serif' },
  { label: "DM Sans", value: '"DM Sans", system-ui, sans-serif' },
  {
    label: "Plus Jakarta",
    value: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  { label: "Nunito", value: '"Nunito", system-ui, sans-serif' },
  { label: "Outfit", value: '"Outfit", system-ui, sans-serif' },
  { label: "Sora", value: '"Sora", system-ui, sans-serif' },
  { label: "Raleway", value: '"Raleway", system-ui, sans-serif' },
];

const MONO_FONTS: FontOption[] = [
  {
    label: "JetBrains Mono",
    value: '"JetBrains Mono", ui-monospace, monospace',
  },
  { label: "Fira Code", value: '"Fira Code", ui-monospace, monospace' },
  { label: "Geist Mono", value: '"Geist Mono", ui-monospace, monospace' },
  { label: "IBM Plex Mono", value: '"IBM Plex Mono", ui-monospace, monospace' },
];

const RADIUS_PRESETS: RadiusPreset[] = [
  { label: "Sharp", sm: "2px", md: "4px", lg: "6px", full: "9999px" },
  { label: "Default", sm: "4px", md: "8px", lg: "12px", full: "9999px" },
  { label: "Soft", sm: "6px", md: "12px", lg: "18px", full: "9999px" },
  { label: "Rounded", sm: "8px", md: "16px", lg: "24px", full: "9999px" },
];

// ─── Derive all surface/text/border tokens from chosen base palette ────────────
function deriveBase(key: BaseKey) {
  const b = BASE[key].stops;
  return {
    L: {
      canvas: b[50],
      surface: b[100],
      subtle: b[200],
      inverse: b[950],
      disabled: b[100],
      border: b[200],
      borderDisabled: b[200],
      fg: b[900],
      fgMuted: b[500],
      fgSubtle: b[400],
      fgInverse: b[50],
      skelBase: b[200],
      skelShine: b[100],
    },
    D: {
      canvas: b[950],
      surface: b[900],
      subtle: b[800],
      inverse: b[100],
      disabled: b[950],
      border: b[800],
      borderDisabled: b[800],
      fg: b[50],
      fgMuted: b[400],
      fgSubtle: b[600],
      fgInverse: b[900],
      skelBase: b[800],
      skelShine: b[700],
    },
  };
}

// ─── Build the CSS custom properties string injected into the editor DOM ───────
// This is what makes the editor itself respond to your selections in real time.
function buildEditorVars({
  base,
  primary,
  secondary,
  radius,
}: BuildEditorVarsParams) {
  const { L } = deriveBase(base);
  const p = BRAND[primary].stops;
  const s = BRAND[secondary].stops;
  const r = RADIUS_PRESETS.find((x) => x.label === radius);
  return `
    --color-canvas:   ${L.canvas};
    --color-surface:  ${L.surface};
    --color-subtle:   ${L.subtle};
    --color-inverse:  ${L.inverse};
    --color-disabled: ${L.disabled};
    --color-fg:          ${L.fg};
    --color-fg-muted:    ${L.fgMuted};
    --color-fg-subtle:   ${L.fgSubtle};
    --color-fg-inverse:  ${L.fgInverse};
    --color-border:          ${L.border};
    --color-border-strong:   ${s[600]};
    --color-border-disabled: ${L.borderDisabled};
    --color-primary:       ${p[600]};
    --color-primary-hover: ${p[500]};
    --color-primary-fg:    #ffffff;
    --color-secondary:       ${s[600]};
    --color-secondary-hover: ${s[500]};
    --color-secondary-fg:    #ffffff;
    --color-link:       ${s[600]};
    --color-link-hover: ${s[700]};
    --ring: ${s[600]};
    --radius-sm:   ${r?.sm};
    --radius-md:   ${r?.md};
    --radius-lg:   ${r?.lg};
    --radius-full: ${r?.full};
  `;
}

// ─── Generate the full globals.css output ────────────────────────────────────
function generateCSS({
  base,
  primary,
  secondary,
  font,
  monoFont,
  radius,
}: ThemeConfig) {
  const p = BRAND[primary].stops;
  const s = BRAND[secondary].stops;
  const r = RADIUS_PRESETS.find((x) => x.label === radius);
  const { L, D } = deriveBase(base);

  return `@import "tailwindcss";

@theme {
  /* ─────────────────────────────────────────
     BACKGROUNDS  (base: ${base})
     bg-canvas        → page root background
     bg-surface        → cards, panels, sidebars
     bg-subtle         → hover tints, striped rows, divider fills
     bg-inverse        → dark sections, inverted hero blocks
     bg-disabled       → disabled input / button background
  ───────────────────────────────────────── */
  --color-canvas:   ${L.canvas};
  --color-surface:  ${L.surface};
  --color-subtle:   ${L.subtle};
  --color-inverse:  ${L.inverse};
  --color-disabled: ${L.disabled};

  /* ─────────────────────────────────────────
     OVERLAY / SCRIM
     bg-overlay        → modal backdrop, drawer scrim
     bg-overlay-subtle → image overlays, hover tints on media
  ───────────────────────────────────────── */
  --color-overlay:        rgb(0 0 0 / 0.5);
  --color-overlay-subtle: rgb(0 0 0 / 0.2);

  /* ─────────────────────────────────────────
     FOREGROUND (TEXT)  (base: ${base})
     text-fg           → primary body copy
     text-fg-muted     → secondary / helper text, captions
     text-fg-subtle    → disabled labels, placeholders, timestamps
     text-fg-inverse   → text on dark / inverse backgrounds
  ───────────────────────────────────────── */
  --color-fg:         ${L.fg};
  --color-fg-muted:   ${L.fgMuted};
  --color-fg-subtle:  ${L.fgSubtle};
  --color-fg-inverse: ${L.fgInverse};

  /* ─────────────────────────────────────────
     BRAND — PRIMARY  (${primary})
     bg-primary        → filled CTA buttons, active nav indicators
     bg-primary-hover  → hover state on filled primary buttons
     text-primary      → brand-colored text links
     border-primary    → active tab underlines, focus accents
     text-primary-fg   → text ON a filled primary background
  ───────────────────────────────────────── */
  --color-primary:       ${p[600]};
  --color-primary-hover: ${p[500]};
  --color-primary-fg:    #ffffff;

  /* ─────────────────────────────────────────
     BRAND — SECONDARY  (${secondary})
     bg-secondary        → secondary buttons, badge fills, tag backgrounds
     bg-secondary-hover  → hover state on secondary buttons
     text-secondary-fg   → text ON a filled secondary background
  ───────────────────────────────────────── */
  --color-secondary:       ${s[600]};
  --color-secondary-hover: ${s[500]};
  --color-secondary-fg:    #ffffff;

  /* ─────────────────────────────────────────
     LINKS
     text-link       → anchor tags, inline text links
     text-link-hover → hover state on text links
  ───────────────────────────────────────── */
  --color-link:       ${s[600]};
  --color-link-hover: ${s[700]};

  /* ─────────────────────────────────────────
     BORDERS  (base: ${base})
     border-base     → default input borders, card outlines, dividers
     border-strong   → focus rings, active input borders
     border-disabled → disabled input / select borders
  ───────────────────────────────────────── */
  --color-border:          ${L.border};
  --color-border-strong:   ${s[600]};
  --color-border-disabled: ${L.borderDisabled};

  /* ─────────────────────────────────────────
     SEMANTIC TRIPLETS
       base   → icon color, border accent        e.g. text-success  border-success
       subtle → soft background tint             e.g. bg-success-subtle
       strong → readable text on that tint       e.g. text-success-strong
  ───────────────────────────────────────── */
  --color-success:        #16a34a;
  --color-success-subtle: #f0fdf4;
  --color-success-strong: #14532d;

  --color-warning:        #d97706;
  --color-warning-subtle: #fffbeb;
  --color-warning-strong: #78350f;

  --color-danger:         #dc2626;
  --color-danger-subtle:  #fef2f2;
  --color-danger-strong:  #7f1d1d;

  --color-info:           #2563eb;
  --color-info-subtle:    #eff6ff;
  --color-info-strong:    #1e3a8a;

  /* ─────────────────────────────────────────
     SKELETON / LOADING  (base: ${base})
     bg-skeleton-base  → base fill of skeleton placeholder blocks
     bg-skeleton-shine → shimmer highlight (use in CSS @keyframes)
       <div className="bg-skeleton-base animate-pulse rounded-md" />
  ───────────────────────────────────────── */
  --color-skeleton-base:  ${L.skelBase};
  --color-skeleton-shine: ${L.skelShine};

  /* ─────────────────────────────────────────
     FOCUS RING
     Applied via .focus-ring-visible on every interactive element
       <button className="focus-ring-visible" />
       <input  className="focus-ring-visible" />
       <a      className="focus-ring-visible" />
  ───────────────────────────────────────── */
  --ring:        ${s[600]};
  --ring-offset: 2px;

  /* ─────────────────────────────────────────
     SPACING — 8pt grid
     Use Tailwind spacing classes wherever possible (p-4, gap-6, mt-8).
     Use var(--spacing-*) only inside @layer components or raw CSS.
       4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 128
  ───────────────────────────────────────── */
  --spacing-1:  4px;    /* p-1  gap-1  mt-1  */
  --spacing-2:  8px;    /* p-2  gap-2  mt-2  */
  --spacing-3:  12px;   /* p-3  gap-3  mt-3  */
  --spacing-4:  16px;   /* p-4  gap-4  mt-4  */
  --spacing-6:  24px;   /* p-6  gap-6  mt-6  */
  --spacing-8:  32px;   /* p-8  gap-8  mt-8  */
  --spacing-12: 48px;   /* p-12 gap-12 mt-12 */
  --spacing-16: 64px;   /* p-16 gap-16 mt-16 */
  --spacing-20: 80px;   /* p-20 gap-20 mt-20 — section vertical padding */
  --spacing-24: 96px;   /* p-24 gap-24 mt-24 — hero vertical padding    */
  --spacing-32: 128px;  /* p-32 gap-32 mt-32 — full-bleed section gaps  */

  /* ─────────────────────────────────────────
     TYPOGRAPHY — FONT FAMILIES
     font-sans → all UI text (default)
     font-mono → code blocks, IDs, prices, data tables, input[type=number]
  ───────────────────────────────────────── */
  --font-sans: ${font};
  --font-mono: ${monoFont};

  /* ─────────────────────────────────────────
     TYPOGRAPHY — FONT SIZES
     text-xs      → badges, labels, legal copy          (12px)
     text-sm      → captions, table cells, helper text  (14px)
     text-base    → body copy                           (16px)
     text-lg      → card titles, subheadings            (20px)
     text-xl      → section headings                    (24px)
     text-2xl     → page titles, feature headings       (32px)
     text-3xl     → large hero subheadings              (40px)
     text-display → hero headlines, marketing copy      (56px)
  ───────────────────────────────────────── */
  --text-xs:      0.75rem;
  --text-sm:      0.875rem;
  --text-base:    1rem;
  --text-lg:      1.25rem;
  --text-xl:      1.5rem;
  --text-2xl:     2rem;
  --text-3xl:     2.5rem;
  --text-display: 3.5rem;

  /* ─────────────────────────────────────────
     TYPOGRAPHY — FONT WEIGHTS
     font-normal   → body copy, descriptions
     font-medium   → labels, UI emphasis
     font-semibold → subheadings, card titles
     font-bold     → display headings, price tags, CTAs
  ───────────────────────────────────────── */
  --font-normal:   400;  /* font-normal   */
  --font-medium:   500;  /* font-medium   */
  --font-semibold: 600;  /* font-semibold */
  --font-bold:     700;  /* font-bold     */

  /* ─────────────────────────────────────────
     TYPOGRAPHY — LINE HEIGHTS
     leading-none    → single-line UI: buttons, badges, table cells
     leading-tight   → headings, display text
     leading-snug    → card titles, short labels
     leading-normal  → body copy, descriptions
     leading-display → oversized hero headlines
  ───────────────────────────────────────── */
  --leading-none:    1;
  --leading-tight:   1.25;
  --leading-snug:    1.4;
  --leading-normal:  1.6;
  --leading-display: 1.05;

  /* ─────────────────────────────────────────
     BORDER RADIUS  (preset: ${radius})
     rounded-sm   → chips, tags, small badges
     rounded-md   → inputs, buttons, dropdowns
     rounded-lg   → cards, modals, panels
     rounded-full → pill buttons, avatars, status dots
  ───────────────────────────────────────── */
  --radius-sm:   ${r?.sm};
  --radius-md:   ${r?.md};
  --radius-lg:   ${r?.lg};
  --radius-full: ${r?.full};

  /* ─────────────────────────────────────────
     SHADOWS
     shadow-none → explicit reset
     shadow-sm   → cards, input fields, small dropdowns
     shadow-md   → floating panels, popovers, date pickers
     shadow-lg   → modals, drawers, command palettes
  ───────────────────────────────────────── */
  --shadow-none: none;
  --shadow-sm:   0 1px 3px 0 rgb(0 0 0 / 0.08);
  --shadow-md:   0 4px 16px 0 rgb(0 0 0 / 0.10);
  --shadow-lg:   0 8px 32px 0 rgb(0 0 0 / 0.14), 0 2px 8px 0 rgb(0 0 0 / 0.08);

  /* ─────────────────────────────────────────
     Z-INDEX — semantic layers
     Always use these instead of raw numbers.
  ───────────────────────────────────────── */
  --z-base:     0;    /* z-[var(--z-base)]     */
  --z-sticky:   100;  /* z-[var(--z-sticky)]   */
  --z-dropdown: 200;  /* z-[var(--z-dropdown)] */
  --z-popover:  300;  /* z-[var(--z-popover)]  */
  --z-modal:    400;  /* z-[var(--z-modal)]    */
  --z-toast:    500;  /* z-[var(--z-toast)]    */
}

/* ─────────────────────────────────────────
   DARK THEME  (base: ${base})
   Apply by setting data-theme="dark" on <html>.
   Only values that change in dark mode are listed.
   Spacing, radius, z-index, font stacks are unchanged.
───────────────────────────────────────── */
[data-theme="dark"] {
  --color-canvas:          ${D.canvas};
  --color-surface:         ${D.surface};
  --color-subtle:          ${D.subtle};
  --color-inverse:         ${D.inverse};
  --color-disabled:        ${D.disabled};

  --color-overlay:         rgb(0 0 0 / 0.7);
  --color-overlay-subtle:  rgb(0 0 0 / 0.35);

  --color-fg:              ${D.fg};
  --color-fg-muted:        ${D.fgMuted};
  --color-fg-subtle:       ${D.fgSubtle};
  --color-fg-inverse:      ${D.fgInverse};

  --color-primary:         ${p[500]};
  --color-primary-hover:   ${p[400]};
  --color-primary-fg:      #ffffff;

  --color-secondary:       ${s[400]};
  --color-secondary-hover: ${s[300]};
  --color-secondary-fg:    #ffffff;

  --color-link:            ${s[400]};
  --color-link-hover:      ${s[300]};

  --color-border:          ${D.border};
  --color-border-strong:   ${s[400]};
  --color-border-disabled: ${D.borderDisabled};

  --color-success:         #4ade80;
  --color-success-subtle:  #052e16;
  --color-success-strong:  #bbf7d0;

  --color-warning:         #fbbf24;
  --color-warning-subtle:  #1c1200;
  --color-warning-strong:  #fef08a;

  --color-danger:          #f87171;
  --color-danger-subtle:   #1f0707;
  --color-danger-strong:   #fecaca;

  --color-info:            #60a5fa;
  --color-info-subtle:     #0a1628;
  --color-info-strong:     #bfdbfe;

  --color-skeleton-base:   ${D.skelBase};
  --color-skeleton-shine:  ${D.skelShine};

  --ring:                  ${s[400]};

  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.30);
  --shadow-md: 0 4px 16px 0 rgb(0 0 0 / 0.40);
  --shadow-lg: 0 8px 32px 0 rgb(0 0 0 / 0.50), 0 2px 8px 0 rgb(0 0 0 / 0.30);
}

/* ─────────────────────────────────────────
   FOCUS RING UTILITY
   <button className="focus-ring-visible" />
   <input  className="focus-ring-visible" />
   <a      className="focus-ring-visible" />
───────────────────────────────────────── */
@layer utilities {
  .focus-ring-visible:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: var(--ring-offset);
  }
}
`;
}

// ─── Sidebar UI primitives — consume CSS vars so host theme applies ───────────

function Label({ children }: LabelProps) {
  return (
    <p
      style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "var(--color-fg-muted)",
        margin: "0 0 8px 0",
      }}
    >
      {children}
    </p>
  );
}

function Strip({ stops }: StripProps) {
  const previewStops: PaletteStop[] = [100, 300, 500, 700, 900];

  return (
    <span style={{ display: "flex", gap: 2 }}>
      {previewStops.map((s) => (
        <span
          key={s}
          style={{
            width: 12,
            height: 12,
            borderRadius: 3,
            background: stops[s],
            border: "1px solid rgba(0,0,0,0.08)",
            display: "inline-block",
          }}
        />
      ))}
    </span>
  );
}

function PickerRow({
  label,
  desc,
  selected,
  accent,
  onClick,
  right,
}: PickerRowProps) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        padding: "7px 10px",
        borderRadius: 8,
        width: "100%",
        textAlign: "left",
        cursor: "pointer",
        marginBottom: 2,
        transition: "all 100ms ease",
        border: selected ? `1.5px solid ${accent}` : "1.5px solid transparent",
        background: selected
          ? `color-mix(in oklch, ${accent} 12%, var(--color-canvas))`
          : "transparent",
      }}
    >
      <span style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <span
          style={{
            fontSize: 13,
            fontWeight: selected ? 600 : 400,
            color: "var(--color-fg)",
          }}
        >
          {label}
        </span>
        {desc && (
          <span style={{ fontSize: 11, color: "var(--color-fg-muted)" }}>
            {desc}
          </span>
        )}
      </span>
      {right}
    </button>
  );
}

function BrandPicker({ value, onChange }: BrandPickerProps) {
  return (Object.keys(BRAND) as BrandKey[]).map((key) => (
    <PickerRow
      key={key}
      label={key}
      selected={value === key}
      accent={BRAND[key].stops[500]}
      onClick={() => onChange(key)}
      right={<Strip stops={BRAND[key].stops} />}
    />
  ));
}

function BasePicker({ value, onChange }: BasePickerProps) {
  return (Object.keys(BASE) as BaseKey[]).map((key) => {
    const pal = BASE[key];
    const mid = pal.stops[500];
    // Show full scale for base palettes
    const allStops: PaletteStop[] = [50, 200, 400, 600, 800, 950];
    return (
      <PickerRow
        key={key}
        label={key}
        desc={pal.desc}
        selected={value === key}
        accent={mid}
        onClick={() => onChange(key)}
        right={
          <span style={{ display: "flex", gap: 2 }}>
            {allStops.map((s) => (
              <span
                key={s}
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 2,
                  background: pal.stops[s],
                  border: "1px solid rgba(0,0,0,0.08)",
                  display: "inline-block",
                }}
              />
            ))}
          </span>
        }
      />
    );
  });
}

function FontPicker({ options, value, onChange }: FontPickerProps) {
  return options.map((f) => (
    <PickerRow
      key={f.label}
      label={f.label}
      selected={value === f.value}
      accent="var(--color-secondary)"
      onClick={() => onChange(f.value)}
      right={
        <span
          style={{
            fontSize: 13,
            color: "var(--color-fg-muted)",
            fontFamily: f.value,
          }}
        >
          Aa
        </span>
      }
    />
  ));
}

function RadiusPicker({ value, onChange }: RadiusPickerProps) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
      {RADIUS_PRESETS.map((r) => {
        const sel = value === r.label;
        return (
          <button
            key={r.label}
            onClick={() => onChange(r.label)}
            style={{
              padding: "12px 10px",
              borderRadius: 10,
              cursor: "pointer",
              transition: "all 100ms ease",
              border: sel
                ? "1.5px solid var(--color-secondary)"
                : "1.5px solid var(--color-border)",
              background: sel
                ? "color-mix(in oklch, var(--color-secondary) 10%, var(--color-canvas))"
                : "var(--color-surface)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                width: 28,
                height: 28,
                display: "block",
                transition: "all 100ms ease",
                borderRadius: r.md,
                background: sel
                  ? "var(--color-secondary)"
                  : "var(--color-subtle)",
              }}
            />
            <span
              style={{
                fontSize: 12,
                fontWeight: sel ? 600 : 400,
                color: sel ? "var(--color-secondary)" : "var(--color-fg-muted)",
              }}
            >
              {r.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Preview panel ─────────────────────────────────────────────────────────────
function Preview({ primary, secondary, base, font, radius }: PreviewProps) {
  const p = BRAND[primary].stops;
  const s = BRAND[secondary].stops;
  const r = RADIUS_PRESETS.find((x) => x.label === radius);

  const section = (title: string) => (
    <p
      style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.07em",
        textTransform: "uppercase",
        color: "var(--color-fg-muted)",
        margin: "0 0 10px 0",
      }}
    >
      {title}
    </p>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        fontFamily: font,
      }}
    >
      {/* Buttons */}
      <div>
        {section("Buttons")}
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {[
            { label: "Primary", bg: p[600], color: "#fff", border: "none" },
            { label: "Secondary", bg: s[600], color: "#fff", border: "none" },
            {
              label: "Outline",
              bg: "transparent",
              color: p[600],
              border: `1.5px solid ${p[600]}`,
            },
            {
              label: "Ghost",
              bg: "var(--color-subtle)",
              color: "var(--color-fg)",
              border: "none",
            },
            {
              label: "Muted",
              bg: "transparent",
              color: "var(--color-fg-muted)",
              border: `1px solid var(--color-border)`,
            },
          ].map((b) => (
            <button
              key={b.label}
              style={{
                background: b.bg,
                color: b.color,
                border: b.border,
                borderRadius: r?.md,
                padding: "8px 18px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: font,
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div>
        {section("Badges & chips")}
        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {[
            { label: "Primary", bg: p[100], color: p[800] },
            { label: "Secondary", bg: s[100], color: s[800] },
            { label: "Success", bg: "#f0fdf4", color: "#14532d" },
            { label: "Warning", bg: "#fffbeb", color: "#78350f" },
            { label: "Danger", bg: "#fef2f2", color: "#7f1d1d" },
            { label: "Info", bg: "#eff6ff", color: "#1e3a8a" },
          ].map((b) => (
            <span
              key={b.label}
              style={{
                background: b.bg,
                color: b.color,
                borderRadius: r?.sm,
                padding: "3px 10px",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {b.label}
            </span>
          ))}
          <span
            style={{
              background: "var(--color-subtle)",
              color: "var(--color-fg-muted)",
              borderRadius: r?.full,
              padding: "3px 12px",
              fontSize: 12,
              fontWeight: 500,
              border: "1px solid var(--color-border)",
            }}
          >
            Pill
          </span>
        </div>
      </div>

      {/* Card */}
      <div>
        {section("Card")}
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: r?.lg,
            padding: "16px 20px",
            maxWidth: 360,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: r?.full,
                background: p[100],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 700, color: p[700] }}>
                AJ
              </span>
            </div>
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-fg)",
                }}
              >
                Alex Johnson
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  color: "var(--color-fg-muted)",
                }}
              >
                Product Designer
              </p>
            </div>
            <span
              style={{
                marginLeft: "auto",
                background: p[100],
                color: p[800],
                borderRadius: r?.sm,
                padding: "2px 8px",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Pro
            </span>
          </div>
          <p
            style={{
              margin: "0 0 14px",
              fontSize: 13,
              color: "var(--color-fg-muted)",
              lineHeight: 1.6,
            }}
          >
            Building the new dashboard components. Theme looks sharp with this
            palette.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              style={{
                background: p[600],
                color: "#fff",
                border: "none",
                borderRadius: r?.md,
                padding: "7px 16px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Follow
            </button>
            <button
              style={{
                background: "transparent",
                color: "var(--color-fg-muted)",
                border: "1px solid var(--color-border)",
                borderRadius: r?.md,
                padding: "7px 16px",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Message
            </button>
          </div>
        </div>
      </div>

      {/* Form */}
      <div>
        {section("Form")}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            maxWidth: 360,
          }}
        >
          {[
            {
              label: "Email address",
              placeholder: "alex@example.com",
              type: "email",
            },
            { label: "Full name", placeholder: "Alex Johnson", type: "text" },
          ].map((f) => (
            <div key={f.label}>
              <label
                style={{
                  display: "block",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "var(--color-fg)",
                  marginBottom: 5,
                }}
              >
                {f.label}
              </label>
              <input
                readOnly
                placeholder={f.placeholder}
                type={f.type}
                style={{
                  width: "100%",
                  padding: "8px 12px",
                  borderRadius: r?.md,
                  boxSizing: "border-box",
                  border: `1.5px solid var(--color-border)`,
                  fontSize: 14,
                  color: "var(--color-fg)",
                  background: "var(--color-canvas)",
                  outline: "none",
                  fontFamily: font,
                }}
              />
            </div>
          ))}
          <button
            style={{
              background: p[600],
              color: "#fff",
              border: "none",
              borderRadius: r?.md,
              padding: "9px 0",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              width: "100%",
              fontFamily: font,
            }}
          >
            Save changes
          </button>
        </div>
      </div>

      {/* Typography */}
      <div>
        {section("Typography")}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <p
            style={{
              margin: 0,
              fontSize: 40,
              fontWeight: 700,
              color: "var(--color-fg)",
              lineHeight: 1.1,
            }}
          >
            Display heading
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 600,
              color: "var(--color-fg)",
            }}
          >
            Section heading
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 16,
              color: "var(--color-fg-muted)",
              lineHeight: 1.6,
            }}
          >
            Body copy. The quick brown fox jumps over the lazy dog.
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 12,
              color: "var(--color-fg-subtle)",
              fontFamily: "monospace",
            }}
          >
            Mono · user_id: 8f3a9c2d · $1,249.00
          </p>
          <a
            href="#"
            style={{
              fontSize: 14,
              color: s[600],
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Text link →
          </a>
        </div>
      </div>

      {/* Surfaces */}
      <div>
        {section("Surfaces  (base: " + base + ")")}
        <div style={{ display: "flex", gap: 8 }}>
          {[
            {
              label: "canvas",
              bg: "var(--color-canvas)",
              border: "1px solid var(--color-border)",
            },
            {
              label: "surface",
              bg: "var(--color-surface)",
              border: "1px solid var(--color-border)",
            },
            { label: "subtle", bg: "var(--color-subtle)", border: "none" },
            { label: "inverse", bg: "var(--color-inverse)", border: "none" },
          ].map((x) => (
            <div
              key={x.label}
              style={{
                flex: 1,
                borderRadius: r?.md,
                padding: "10px 8px",
                background: x.bg,
                border: x.border,
                textAlign: "center",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color:
                    x.label === "inverse"
                      ? "var(--color-fg-inverse)"
                      : "var(--color-fg-muted)",
                }}
              >
                {x.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Action buttons ───────────────────────────────────────────────────────────
function CopyBtn({ text }: CopyBtnProps) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      style={{
        padding: "7px 14px",
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 150ms ease",
        border: copied
          ? "1.5px solid var(--color-success)"
          : "1.5px solid var(--color-border)",
        background: copied
          ? "var(--color-success-subtle)"
          : "var(--color-surface)",
        color: copied ? "var(--color-success-strong)" : "var(--color-fg-muted)",
      }}
    >
      {copied ? "✓ Copied" : "Copy CSS"}
    </button>
  );
}

function DownloadBtn({ text }: { text: string }) {
  return (
    <button
      onClick={() => {
        const a = Object.assign(document.createElement("a"), {
          href: URL.createObjectURL(new Blob([text], { type: "text/css" })),
          download: "globals.css",
        });
        a.click();
      }}
      style={{
        padding: "7px 14px",
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        border: "none",
        background: "var(--color-primary)",
        color: "var(--color-primary-fg)",
      }}
    >
      ↓ Download
    </button>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function ThemeBuilder() {
  const [base, setBase] = useState<BaseKey>("Zinc");
  const [primary, setPrimary] = useState<BrandKey>("Rose");
  const [secondary, setSecondary] = useState<BrandKey>("Indigo");
  const [font, setFont] = useState('"Inter", system-ui, sans-serif');
  const [monoFont, setMonoFont] = useState(
    '"JetBrains Mono", ui-monospace, monospace'
  );
  const [radius, setRadius] = useState<RadiusPresetLabel>("Default");
  const [panel, setPanel] = useState<PanelKey>("base");
  const [tab, setTab] = useState<PreviewTab>("preview");

  // Inject CSS custom properties into the editor's root element so every
  // var(--color-*) reference in this component reacts live to selections.
  const editorVars = useMemo(
    () => buildEditorVars({ base, primary, secondary, radius }),
    [base, primary, secondary, radius]
  );

  const cssOutput = useMemo(
    () => generateCSS({ base, primary, secondary, font, monoFont, radius }),
    [base, primary, secondary, font, monoFont, radius]
  );

  const navItems: NavItem[] = [
    { key: "base", icon: "◑", label: "Base color" },
    { key: "primary", icon: "●", label: "Primary color" },
    { key: "secondary", icon: "◆", label: "Secondary color" },
    { key: "font", icon: "Aa", label: "Sans font" },
    { key: "mono", icon: "</>", label: "Mono font" },
    { key: "radius", icon: "▢", label: "Border radius" },
  ];
  const previewTabs: PreviewTabItem[] = [
    { key: "preview", label: "Preview" },
    { key: "code", label: "globals.css" },
  ];
  const baseChipStops: PaletteStop[] = [100, 400, 700];

  // Active palette chips for topbar
  const pb = BRAND[primary].stops;
  const sb = BRAND[secondary].stops;
  const bb = BASE[base].stops;

  return (
    // This root div carries the live CSS vars — every child that reads
    // var(--color-canvas) etc. will update immediately on selection change.
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        ...Object.fromEntries(
          editorVars
            .trim()
            .split(";")
            .filter(Boolean)
            .map((line) => {
              const [k, ...v] = line.trim().split(":");
              return [k.trim(), v.join(":").trim()];
            })
        ),
        background: "var(--color-canvas)",
        color: "var(--color-fg)",
        fontFamily: font,
      }}
    >
      {/* ── Nav rail ── */}
      <nav
        style={{
          width: 52,
          background: "var(--color-inverse)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 16,
          gap: 4,
          flexShrink: 0,
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setPanel(item.key)}
            title={item.label}
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontSize: item.icon.length > 2 ? 10 : 14,
              fontWeight: 700,
              transition: "all 100ms ease",
              background:
                panel === item.key ? "rgba(255,255,255,0.15)" : "transparent",
              color:
                panel === item.key
                  ? "var(--color-fg-inverse)"
                  : "rgba(255,255,255,0.35)",
            }}
          >
            {item.icon}
          </button>
        ))}
      </nav>

      {/* ── Sidebar ── */}
      <aside
        style={{
          width: 256,
          background: "var(--color-surface)",
          borderRight: "1px solid var(--color-border)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: "12px 14px 10px",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 12,
              fontWeight: 700,
              color: "var(--color-fg)",
              letterSpacing: "-0.01em",
            }}
          >
            {navItems.find((i) => i.key === panel)?.label}
          </p>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "10px 8px" }}>
          {panel === "base" && (
            <>
              <Label>Neutral scale for surfaces, borders &amp; text</Label>
              <BasePicker value={base} onChange={setBase} />
            </>
          )}
          {panel === "primary" && (
            <>
              <Label>Primary brand color</Label>
              <BrandPicker value={primary} onChange={setPrimary} />
            </>
          )}
          {panel === "secondary" && (
            <>
              <Label>Secondary / accent color</Label>
              <BrandPicker value={secondary} onChange={setSecondary} />
            </>
          )}
          {panel === "font" && (
            <>
              <Label>Sans-serif font</Label>
              <FontPicker options={FONTS} value={font} onChange={setFont} />
            </>
          )}
          {panel === "mono" && (
            <>
              <Label>Monospace font</Label>
              <FontPicker
                options={MONO_FONTS}
                value={monoFont}
                onChange={setMonoFont}
              />
            </>
          )}
          {panel === "radius" && (
            <>
              <Label>Border radius preset</Label>
              <RadiusPicker value={radius} onChange={setRadius} />
            </>
          )}
        </div>
      </aside>

      {/* ── Main area ── */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          background: "var(--color-canvas)",
        }}
      >
        {/* Topbar */}
        <div
          style={{
            height: 48,
            background: "var(--color-surface)",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            flexShrink: 0,
            gap: 12,
          }}
        >
          {/* Tab switcher */}
          <div
            style={{
              display: "flex",
              gap: 2,
              background: "var(--color-subtle)",
              borderRadius: 8,
              padding: 3,
            }}
          >
            {previewTabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{
                  padding: "4px 14px",
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: t.key === tab ? 600 : 400,
                  transition: "all 100ms ease",
                  background:
                    t.key === tab ? "var(--color-canvas)" : "transparent",
                  color:
                    t.key === tab ? "var(--color-fg)" : "var(--color-fg-muted)",
                  boxShadow:
                    t.key === tab ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Active tokens chip strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flex: 1,
              overflow: "hidden",
            }}
          >
            {/* Base scale mini-strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                background: "var(--color-subtle)",
                borderRadius: 6,
                padding: "3px 8px",
              }}
            >
              {baseChipStops.map((s) => (
                <span
                  key={s}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    background: bb[s],
                    border: "1px solid rgba(0,0,0,0.1)",
                  }}
                />
              ))}
              <span
                style={{
                  fontSize: 11,
                  color: "var(--color-fg-muted)",
                  marginLeft: 2,
                }}
              >
                {base}
              </span>
            </div>
            <span style={{ color: "var(--color-border)", fontSize: 14 }}>
              ·
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: pb[500],
                  border: "1.5px solid rgba(0,0,0,0.1)",
                  display: "inline-block",
                }}
              />
              <span style={{ fontSize: 11, color: "var(--color-fg-muted)" }}>
                {primary}
              </span>
            </div>
            <span style={{ color: "var(--color-border)", fontSize: 14 }}>
              ·
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: sb[500],
                  border: "1.5px solid rgba(0,0,0,0.1)",
                  display: "inline-block",
                }}
              />
              <span style={{ fontSize: 11, color: "var(--color-fg-muted)" }}>
                {secondary}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            <CopyBtn text={cssOutput} />
            <DownloadBtn text={cssOutput} />
          </div>
        </div>

        {/* Content area */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            background:
              tab === "code" ? "var(--color-subtle)" : "var(--color-canvas)",
            padding: tab === "code" ? 0 : 28,
          }}
        >
          {tab === "preview" ? (
            <div style={{ maxWidth: 680, margin: "0 auto" }}>
              <Preview
                primary={primary}
                secondary={secondary}
                base={base}
                font={font}
                radius={radius}
              />
            </div>
          ) : (
            <pre
              style={{
                margin: 0,
                padding: "20px 28px",
                fontSize: 12,
                lineHeight: 1.75,
                color: "var(--color-fg)",
                background: "var(--color-subtle)",
                fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                whiteSpace: "pre",
                minHeight: "100%",
              }}
            >
              {cssOutput}
            </pre>
          )}
        </div>
      </main>
    </div>
  );
}
