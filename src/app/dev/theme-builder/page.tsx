"use client";

import { useState, useMemo, useCallback } from "react";

// ─── Tailwind color palette → oklch values ───────────────────────────────────
// Each palette has: [50,100,200,300,400,500,600,700,800,900,950] stops
// oklch values derived from Tailwind v4 source

const PALETTES = {
  Red: {
    label: "Red",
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
    label: "Orange",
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
    label: "Amber",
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
    label: "Yellow",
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
    label: "Lime",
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
    label: "Green",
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
    label: "Emerald",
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
    label: "Teal",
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
    label: "Cyan",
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
    label: "Sky",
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
    label: "Blue",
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
    label: "Indigo",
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
    label: "Violet",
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
    label: "Purple",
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
    label: "Fuchsia",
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
    label: "Pink",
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
    label: "Rose",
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
  Slate: {
    label: "Slate",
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
    label: "Gray",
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
    label: "Zinc",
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
    label: "Neutral",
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
    label: "Stone",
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

// ─── Font options ─────────────────────────────────────────────────────────────
const FONTS = [
  {
    label: "Inter",
    value: '"Inter", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
  },
  {
    label: "Geist",
    value: '"Geist", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap",
  },
  {
    label: "DM Sans",
    value: '"DM Sans", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap",
  },
  {
    label: "Plus Jakarta",
    value: '"Plus Jakarta Sans", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
  },
  {
    label: "Nunito",
    value: '"Nunito", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700&display=swap",
  },
  {
    label: "Outfit",
    value: '"Outfit", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap",
  },
  {
    label: "Sora",
    value: '"Sora", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700&display=swap",
  },
  {
    label: "Raleway",
    value: '"Raleway", system-ui, sans-serif',
    url: "https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap",
  },
];

const MONO_FONTS = [
  {
    label: "JetBrains Mono",
    value: '"JetBrains Mono", ui-monospace, monospace',
    url: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    label: "Fira Code",
    value: '"Fira Code", ui-monospace, monospace',
    url: "https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&display=swap",
  },
  {
    label: "Geist Mono",
    value: '"Geist Mono", ui-monospace, monospace',
    url: "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&display=swap",
  },
  {
    label: "IBM Plex Mono",
    value: '"IBM Plex Mono", ui-monospace, monospace',
    url: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
];

const RADIUS_PRESETS = [
  {
    label: "Sharp",
    values: { sm: "2px", md: "4px", lg: "6px", full: "9999px" },
  },
  {
    label: "Default",
    values: { sm: "4px", md: "8px", lg: "12px", full: "9999px" },
  },
  {
    label: "Soft",
    values: { sm: "6px", md: "12px", lg: "18px", full: "9999px" },
  },
  {
    label: "Rounded",
    values: { sm: "8px", md: "16px", lg: "24px", full: "9999px" },
  },
];

// ─── Helper: oklch stop swatch ────────────────────────────────────────────────
function oklchToCSS(stop) {
  return stop;
}

// ─── Generate the CSS output ─────────────────────────────────────────────────
function generateCSS({ primary, secondary, font, monoFont, radius }) {
  const p = PALETTES[primary];
  const s = PALETTES[secondary];
  const r = RADIUS_PRESETS.find((x) => x.label === radius);

  return `@import "tailwindcss";

@theme {
  /* ─────────────────────────────────────────
     BACKGROUNDS
     bg-canvas        → page root background
     bg-surface        → cards, panels, sidebars
     bg-subtle         → hover tints, striped rows, divider fills
     bg-inverse        → dark sections, inverted hero blocks
     bg-disabled       → disabled input / button background
  ───────────────────────────────────────── */
  --color-canvas: #ffffff;
  --color-surface: #f9f9f9;
  --color-subtle: #f1f1f1;
  --color-inverse: #111111;
  --color-disabled: #f3f4f6;

  /* ─────────────────────────────────────────
     OVERLAY / SCRIM
     bg-overlay        → modal backdrop, drawer scrim
     bg-overlay-subtle → image overlays, hover tints on media
  ───────────────────────────────────────── */
  --color-overlay: rgb(0 0 0 / 0.5);
  --color-overlay-subtle: rgb(0 0 0 / 0.2);

  /* ─────────────────────────────────────────
     FOREGROUND (TEXT)
     text-fg           → primary body copy
     text-fg-muted     → secondary / helper text, captions
     text-fg-subtle    → disabled labels, placeholders, timestamps
     text-fg-inverse   → text on dark / inverse backgrounds
  ───────────────────────────────────────── */
  --color-fg: #111111;
  --color-fg-muted: #6b7280;
  --color-fg-subtle: #9ca3af;
  --color-fg-inverse: #ffffff;

  /* ─────────────────────────────────────────
     BRAND — PRIMARY (${primary})
     bg-primary        → filled CTA buttons, active nav indicators
     bg-primary-hover  → hover state on filled primary buttons
     text-primary      → brand-colored text links
     border-primary    → active tab underlines, focus accents
     text-primary-fg   → text ON a filled primary background
  ───────────────────────────────────────── */
  --color-primary: ${p.stops[600]};
  --color-primary-hover: ${p.stops[500]};
  --color-primary-fg: #ffffff;

  /* ─────────────────────────────────────────
     BRAND — SECONDARY (${secondary})
     bg-secondary        → secondary buttons, badge fills, tag backgrounds
     bg-secondary-hover  → hover state on secondary buttons
     text-secondary-fg   → text ON a filled secondary background
  ───────────────────────────────────────── */
  --color-secondary: ${s.stops[600]};
  --color-secondary-hover: ${s.stops[500]};
  --color-secondary-fg: #ffffff;

  /* ─────────────────────────────────────────
     LINKS
     text-link       → anchor tags, inline text links
     text-link-hover → hover state on text links
  ───────────────────────────────────────── */
  --color-link: ${s.stops[600]};
  --color-link-hover: ${s.stops[700]};

  /* ─────────────────────────────────────────
     BORDERS
     border-base     → default input borders, card outlines, dividers
     border-strong   → focus rings, active input borders
     border-disabled → disabled input / select borders
  ───────────────────────────────────────── */
  --color-border: #e5e7eb;
  --color-border-strong: ${s.stops[600]};
  --color-border-disabled: #e5e7eb;

  /* ─────────────────────────────────────────
     SEMANTIC TRIPLETS
       base   → icon color, border accent        e.g. text-success, border-success
       subtle → soft background tint             e.g. bg-success-subtle
       strong → readable text on that tint       e.g. text-success-strong
  ───────────────────────────────────────── */
  --color-success: #16a34a;
  --color-success-subtle: #f0fdf4;
  --color-success-strong: #14532d;

  --color-warning: #d97706;
  --color-warning-subtle: #fffbeb;
  --color-warning-strong: #78350f;

  --color-danger: #dc2626;
  --color-danger-subtle: #fef2f2;
  --color-danger-strong: #7f1d1d;

  --color-info: #2563eb;
  --color-info-subtle: #eff6ff;
  --color-info-strong: #1e3a8a;

  /* ─────────────────────────────────────────
     SKELETON / LOADING
     bg-skeleton-base  → base fill of skeleton placeholder blocks
     bg-skeleton-shine → shimmer highlight (use in CSS @keyframes)
  ───────────────────────────────────────── */
  --color-skeleton-base: #e5e7eb;
  --color-skeleton-shine: #f3f4f6;

  /* ─────────────────────────────────────────
     FOCUS RING
     Applied via .focus-ring-visible on every interactive element
  ───────────────────────────────────────── */
  --ring: ${s.stops[600]};
  --ring-offset: 2px;

  /* ─────────────────────────────────────────
     SPACING — 8pt grid
     Use Tailwind spacing classes wherever possible.
     Reference as var(--spacing-*) only in raw CSS / @layer components.
  ───────────────────────────────────────── */
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-6: 24px;
  --spacing-8: 32px;
  --spacing-12: 48px;
  --spacing-16: 64px;
  --spacing-20: 80px;
  --spacing-24: 96px;
  --spacing-32: 128px;

  /* ─────────────────────────────────────────
     TYPOGRAPHY — FONT FAMILIES
     font-sans  → all UI text (default)
     font-mono  → code blocks, IDs, prices, data tables
  ───────────────────────────────────────── */
  --font-sans: ${font};
  --font-mono: ${monoFont};

  /* ─────────────────────────────────────────
     TYPOGRAPHY — FONT SIZES
     text-xs      → badges, labels, legal copy           (12px)
     text-sm      → captions, table cells, helper text   (14px)
     text-base    → body copy                            (16px)
     text-lg      → card titles, subheadings             (20px)
     text-xl      → section headings                     (24px)
     text-2xl     → page titles, feature headings        (32px)
     text-3xl     → large hero subheadings               (40px)
     text-display → hero headlines, big marketing copy   (56px)
  ───────────────────────────────────────── */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-2xl: 2rem;
  --text-3xl: 2.5rem;
  --text-display: 3.5rem;

  /* ─────────────────────────────────────────
     TYPOGRAPHY — FONT WEIGHTS
     font-normal   → body copy, descriptions
     font-medium   → labels, UI emphasis
     font-semibold → subheadings, card titles
     font-bold     → display headings, price tags, CTAs
  ───────────────────────────────────────── */
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;

  /* ─────────────────────────────────────────
     TYPOGRAPHY — LINE HEIGHTS
     leading-none    → single-line UI: buttons, badges, table cells
     leading-tight   → headings, display text
     leading-snug    → card titles, short labels
     leading-normal  → body copy, descriptions
     leading-display → oversized hero headlines
  ───────────────────────────────────────── */
  --leading-none: 1;
  --leading-tight: 1.25;
  --leading-snug: 1.4;
  --leading-normal: 1.6;
  --leading-display: 1.05;

  /* ─────────────────────────────────────────
     BORDER RADIUS
     rounded-sm   → chips, tags, small badges
     rounded-md   → inputs, buttons, dropdowns
     rounded-lg   → cards, modals, panels
     rounded-full → pill buttons, avatars, status dots
  ───────────────────────────────────────── */
  --radius-sm: ${r.values.sm};
  --radius-md: ${r.values.md};
  --radius-lg: ${r.values.lg};
  --radius-full: ${r.values.full};

  /* ─────────────────────────────────────────
     SHADOWS
     shadow-none → explicit reset
     shadow-sm   → cards, input fields, small dropdowns
     shadow-md   → floating panels, popovers, date pickers
     shadow-lg   → modals, drawers, command palettes
  ───────────────────────────────────────── */
  --shadow-none: none;
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.08);
  --shadow-md: 0 4px 16px 0 rgb(0 0 0 / 0.10);
  --shadow-lg: 0 8px 32px 0 rgb(0 0 0 / 0.14), 0 2px 8px 0 rgb(0 0 0 / 0.08);

  /* ─────────────────────────────────────────
     Z-INDEX — semantic layers
     Always use these instead of raw numbers.
  ───────────────────────────────────────── */
  --z-base: 0;
  --z-sticky: 100;
  --z-dropdown: 200;
  --z-popover: 300;
  --z-modal: 400;
  --z-toast: 500;
}

/* ─────────────────────────────────────────
   DARK THEME
   Apply by setting data-theme="dark" on <html>.
───────────────────────────────────────── */
[data-theme="dark"] {
  --color-canvas: #0a0a0a;
  --color-surface: #151515;
  --color-subtle: #262626;
  --color-inverse: #e5e5e5;
  --color-disabled: #1e1e24;

  --color-overlay: rgb(0 0 0 / 0.7);
  --color-overlay-subtle: rgb(0 0 0 / 0.35);

  --color-fg: #e5e5e5;
  --color-fg-muted: #a7a7a7;
  --color-fg-subtle: #4b5563;
  --color-fg-inverse: #111111;

  --color-primary: ${p.stops[500]};
  --color-primary-hover: ${p.stops[400]};
  --color-primary-fg: #ffffff;

  --color-secondary: ${s.stops[400]};
  --color-secondary-hover: ${s.stops[300]};
  --color-secondary-fg: #ffffff;

  --color-link: ${s.stops[400]};
  --color-link-hover: ${s.stops[300]};

  --color-border: #2e2e36;
  --color-border-strong: ${s.stops[400]};
  --color-border-disabled: #2e2e36;

  --color-success: #4ade80;
  --color-success-subtle: #052e16;
  --color-success-strong: #bbf7d0;

  --color-warning: #fbbf24;
  --color-warning-subtle: #1c1200;
  --color-warning-strong: #fef08a;

  --color-danger: #f87171;
  --color-danger-subtle: #1f0707;
  --color-danger-strong: #fecaca;

  --color-info: #60a5fa;
  --color-info-subtle: #0a1628;
  --color-info-strong: #bfdbfe;

  --color-skeleton-base: #1e1e24;
  --color-skeleton-shine: #2e2e36;

  --ring: ${s.stops[400]};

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

// ─── Swatch dot component ─────────────────────────────────────────────────────
function Swatch({ color, size = 20 }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        border: "1.5px solid rgba(0,0,0,0.12)",
        flexShrink: 0,
      }}
    />
  );
}

// ─── Palette row preview ──────────────────────────────────────────────────────
function PalettePreview({ palette }) {
  const stops = [100, 300, 500, 700, 900];
  return (
    <span style={{ display: "flex", gap: 3, alignItems: "center" }}>
      {stops.map((s) => (
        <span
          key={s}
          style={{
            width: 14,
            height: 14,
            borderRadius: 3,
            background: palette.stops[s],
            border: "1px solid rgba(0,0,0,0.08)",
            display: "inline-block",
          }}
        />
      ))}
    </span>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <p
      style={{
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#9ca3af",
        marginBottom: 8,
        marginTop: 0,
      }}
    >
      {children}
    </p>
  );
}

// ─── Palette picker ───────────────────────────────────────────────────────────
function PalettePicker({ label, value, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <SectionLabel>{label}</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {Object.entries(PALETTES).map(([key, pal]) => {
          const selected = value === key;
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "7px 10px",
                borderRadius: 8,
                border: selected
                  ? `1.5px solid ${pal.stops[500]}`
                  : "1.5px solid transparent",
                background: selected ? `${pal.stops[50]}22` : "transparent",
                cursor: "pointer",
                transition: "all 120ms ease",
                width: "100%",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: selected ? 600 : 400,
                  color: selected ? "#111" : "#374151",
                }}
              >
                {pal.label}
              </span>
              <PalettePreview palette={pal} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Font picker ──────────────────────────────────────────────────────────────
function FontPicker({ label, options, value, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <SectionLabel>{label}</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {options.map((f) => {
          const selected = value === f.value;
          return (
            <button
              key={f.label}
              onClick={() => onChange(f.value)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "7px 10px",
                borderRadius: 8,
                border: selected
                  ? "1.5px solid #6366f1"
                  : "1.5px solid transparent",
                background: selected ? "#eef2ff" : "transparent",
                cursor: "pointer",
                transition: "all 120ms ease",
                width: "100%",
                textAlign: "left",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: selected ? 600 : 400,
                  color: selected ? "#3730a3" : "#374151",
                  fontFamily: f.value,
                }}
              >
                {f.label}
              </span>
              <span
                style={{ fontSize: 12, color: "#9ca3af", fontFamily: f.value }}
              >
                Aa
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Radius picker ────────────────────────────────────────────────────────────
function RadiusPicker({ value, onChange }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <SectionLabel>Border Radius</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {RADIUS_PRESETS.map((r) => {
          const selected = value === r.label;
          return (
            <button
              key={r.label}
              onClick={() => onChange(r.label)}
              style={{
                padding: "8px 10px",
                borderRadius: 8,
                border: selected
                  ? "1.5px solid #6366f1"
                  : "1.5px solid #e5e7eb",
                background: selected ? "#eef2ff" : "#fff",
                cursor: "pointer",
                transition: "all 120ms ease",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  background: selected ? "#6366f1" : "#e5e7eb",
                  borderRadius: r.values.md,
                  display: "block",
                  transition: "all 120ms ease",
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: selected ? 600 : 400,
                  color: selected ? "#3730a3" : "#6b7280",
                }}
              >
                {r.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Preview panel ────────────────────────────────────────────────────────────
function PreviewPanel({ primary, secondary, font, radius }) {
  const p = PALETTES[primary];
  const s = PALETTES[secondary];
  const r = RADIUS_PRESETS.find((x) => x.label === radius);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        fontFamily: font,
      }}
    >
      {/* Buttons */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: "#9ca3af",
            marginBottom: 10,
          }}
        >
          Buttons
        </p>
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <button
            style={{
              background: p.stops[600],
              color: "#fff",
              border: "none",
              borderRadius: r.values.md,
              padding: "8px 18px",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: font,
            }}
          >
            Primary
          </button>
          <button
            style={{
              background: s.stops[600],
              color: "#fff",
              border: "none",
              borderRadius: r.values.md,
              padding: "8px 18px",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: font,
            }}
          >
            Secondary
          </button>
          <button
            style={{
              background: "transparent",
              color: p.stops[600],
              border: `1.5px solid ${p.stops[600]}`,
              borderRadius: r.values.md,
              padding: "8px 18px",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: font,
            }}
          >
            Outline
          </button>
          <button
            style={{
              background: "#f3f4f6",
              color: "#374151",
              border: "none",
              borderRadius: r.values.md,
              padding: "8px 18px",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: font,
            }}
          >
            Ghost
          </button>
        </div>
      </div>

      {/* Badges */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: "#9ca3af",
            marginBottom: 10,
          }}
        >
          Badges
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            { bg: p.stops[100], color: p.stops[800], label: "Primary" },
            { bg: s.stops[100], color: s.stops[800], label: "Secondary" },
            { bg: "#f0fdf4", color: "#14532d", label: "Success" },
            { bg: "#fffbeb", color: "#78350f", label: "Warning" },
            { bg: "#fef2f2", color: "#7f1d1d", label: "Danger" },
            { bg: "#eff6ff", color: "#1e3a8a", label: "Info" },
          ].map((b) => (
            <span
              key={b.label}
              style={{
                background: b.bg,
                color: b.color,
                borderRadius: r.values.sm,
                padding: "3px 10px",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: font,
              }}
            >
              {b.label}
            </span>
          ))}
        </div>
      </div>

      {/* Card */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: "#9ca3af",
            marginBottom: 10,
          }}
        >
          Card
        </p>
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: r.values.lg,
            padding: "16px 20px",
            maxWidth: 340,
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
                width: 36,
                height: 36,
                borderRadius: r?.values.full,
                background: p.stops[100],
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{ fontSize: 14, fontWeight: 700, color: p.stops[700] }}
              >
                AJ
              </span>
            </div>
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#111",
                  fontFamily: font,
                }}
              >
                Alex Johnson
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  color: "#9ca3af",
                  fontFamily: font,
                }}
              >
                Product Designer
              </p>
            </div>
          </div>
          <p
            style={{
              margin: "0 0 14px",
              fontSize: 13,
              color: "#6b7280",
              lineHeight: 1.6,
              fontFamily: font,
            }}
          >
            Working on the new dashboard components. Theme looks great with this
            palette.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              style={{
                background: p.stops[600],
                color: "#fff",
                border: "none",
                borderRadius: r.values.md,
                padding: "6px 14px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: font,
              }}
            >
              Follow
            </button>
            <button
              style={{
                background: "transparent",
                color: "#374151",
                border: "1px solid #e5e7eb",
                borderRadius: r.values.md,
                padding: "6px 14px",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: font,
              }}
            >
              Message
            </button>
          </div>
        </div>
      </div>

      {/* Input */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: "#9ca3af",
            marginBottom: 10,
          }}
        >
          Form
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            maxWidth: 340,
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                fontSize: 13,
                fontWeight: 500,
                color: "#374151",
                marginBottom: 5,
                fontFamily: font,
              }}
            >
              Email address
            </label>
            <input
              readOnly
              value="alex@example.com"
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: r.values.md,
                border: "1.5px solid #e5e7eb",
                fontSize: 14,
                color: "#111",
                fontFamily: font,
                outline: "none",
                boxSizing: "border-box",
                background: "#fff",
              }}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: 13,
                fontWeight: 500,
                color: "#374151",
                marginBottom: 5,
                fontFamily: font,
              }}
            >
              Role
            </label>
            <select
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: r.values.md,
                border: "1.5px solid #e5e7eb",
                fontSize: 14,
                color: "#111",
                fontFamily: font,
                outline: "none",
                background: "#fff",
              }}
            >
              <option>Designer</option>
            </select>
          </div>
          <button
            style={{
              background: p.stops[600],
              color: "#fff",
              border: "none",
              borderRadius: r.values.md,
              padding: "9px 0",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: font,
              width: "100%",
            }}
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Typography */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: "#9ca3af",
            marginBottom: 10,
          }}
        >
          Typography
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <p
            style={{
              margin: 0,
              fontSize: 36,
              fontWeight: 700,
              color: "#111",
              lineHeight: 1.1,
              fontFamily: font,
            }}
          >
            Display heading
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 600,
              color: "#374151",
              fontFamily: font,
            }}
          >
            Section heading
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 16,
              fontWeight: 400,
              color: "#6b7280",
              lineHeight: 1.6,
              fontFamily: font,
            }}
          >
            Body copy. The quick brown fox jumps over the lazy dog.
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 12,
              fontWeight: 500,
              color: p.stops[600],
              fontFamily: font,
            }}
          >
            Text link →
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Copy button ──────────────────────────────────────────────────────────────
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      style={{
        padding: "8px 16px",
        borderRadius: 8,
        border: copied ? "1.5px solid #16a34a" : "1.5px solid #e5e7eb",
        background: copied ? "#f0fdf4" : "#fff",
        color: copied ? "#14532d" : "#374151",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 150ms ease",
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {copied ? "✓ Copied!" : "Copy CSS"}
    </button>
  );
}

// ─── Download button ──────────────────────────────────────────────────────────
function DownloadButton({ text }) {
  const handleDownload = useCallback(() => {
    const blob = new Blob([text], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "globals.css";
    a.click();
    URL.revokeObjectURL(url);
  }, [text]);

  return (
    <button
      onClick={handleDownload}
      style={{
        padding: "8px 16px",
        borderRadius: 8,
        border: "1.5px solid #6366f1",
        background: "#6366f1",
        color: "#fff",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      ↓ Download globals.css
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function ThemeBuilder() {
  const [primary, setPrimary] = useState("Rose");
  const [secondary, setSecondary] = useState("Indigo");
  const [font, setFont] = useState('"Inter", system-ui, sans-serif');
  const [monoFont, setMonoFont] = useState(
    '"JetBrains Mono", ui-monospace, monospace'
  );
  const [radius, setRadius] = useState("Default");
  const [activeTab, setActiveTab] = useState("primary");
  const [previewTab, setPreviewTab] = useState("preview");

  const css = useMemo(
    () => generateCSS({ primary, secondary, font, monoFont, radius }),
    [primary, secondary, font, monoFont, radius]
  );

  const sidebarTabs = [
    { key: "primary", label: "Primary Color" },
    { key: "secondary", label: "Secondary Color" },
    { key: "font", label: "Sans Font" },
    { key: "mono", label: "Mono Font" },
    { key: "radius", label: "Border Radius" },
  ];

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: '"Inter", system-ui, sans-serif',
        background: "#f8f8f8",
        overflow: "hidden",
      }}
    >
      {/* ── Left nav tabs ── */}
      <div
        style={{
          width: 52,
          background: "#111",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 16,
          gap: 4,
          flexShrink: 0,
        }}
      >
        {sidebarTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            title={t.label}
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: "none",
              background: activeTab === t.key ? "#333" : "transparent",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: activeTab === t.key ? "#fff" : "#888",
              fontSize: 15,
              transition: "all 120ms ease",
            }}
          >
            {
              {
                primary: "🎨",
                secondary: "✦",
                font: "Aa",
                mono: "</>",
                radius: "▢",
              }[t.key]
            }
          </button>
        ))}
      </div>

      {/* ── Sidebar panel ── */}
      <div
        style={{
          width: 240,
          background: "#fff",
          borderRight: "1px solid #e5e7eb",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            padding: "14px 14px 8px",
            borderBottom: "1px solid #f3f4f6",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 12,
              fontWeight: 700,
              color: "#111",
              letterSpacing: "-0.01em",
            }}
          >
            {sidebarTabs.find((t) => t.key === activeTab)?.label}
          </p>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "12px 10px" }}>
          {activeTab === "primary" && (
            <PalettePicker
              label="Primary Color"
              value={primary}
              onChange={setPrimary}
            />
          )}
          {activeTab === "secondary" && (
            <PalettePicker
              label="Secondary Color"
              value={secondary}
              onChange={setSecondary}
            />
          )}
          {activeTab === "font" && (
            <FontPicker
              label="Sans Font"
              options={FONTS}
              value={font}
              onChange={setFont}
            />
          )}
          {activeTab === "mono" && (
            <FontPicker
              label="Mono Font"
              options={MONO_FONTS}
              value={monoFont}
              onChange={setMonoFont}
            />
          )}
          {activeTab === "radius" && (
            <RadiusPicker value={radius} onChange={setRadius} />
          )}
        </div>
      </div>

      {/* ── Main area ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Topbar */}
        <div
          style={{
            height: 48,
            background: "#fff",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: 2 }}>
            {[
              { key: "preview", label: "Preview" },
              { key: "code", label: "globals.css" },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setPreviewTab(t.key)}
                style={{
                  padding: "5px 14px",
                  borderRadius: 6,
                  border: "none",
                  background: previewTab === t.key ? "#f3f4f6" : "transparent",
                  color: previewTab === t.key ? "#111" : "#9ca3af",
                  fontSize: 13,
                  fontWeight: previewTab === t.key ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 120ms ease",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {/* Active palette chips */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginRight: 8,
              }}
            >
              <Swatch color={PALETTES[primary].stops[500]} size={16} />
              <span style={{ fontSize: 12, color: "#6b7280" }}>{primary}</span>
              <span style={{ color: "#d1d5db", fontSize: 12 }}>·</span>
              <Swatch color={PALETTES[secondary].stops[500]} size={16} />
              <span style={{ fontSize: 12, color: "#6b7280" }}>
                {secondary}
              </span>
            </div>
            <CopyButton text={css} />
            <DownloadButton text={css} />
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: previewTab === "preview" ? 24 : 0,
          }}
        >
          {previewTab === "preview" ? (
            <div style={{ maxWidth: 680, margin: "0 auto" }}>
              <PreviewPanel
                primary={primary}
                secondary={secondary}
                font={font}
                radius={radius}
              />
            </div>
          ) : (
            <pre
              style={{
                margin: 0,
                padding: "20px 24px",
                fontSize: 12,
                lineHeight: 1.7,
                color: "#374151",
                background: "#fafafa",
                fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                whiteSpace: "pre",
                minHeight: "100%",
              }}
            >
              {css}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
