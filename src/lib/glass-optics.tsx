import { useSyncExternalStore } from "react";

export const DEFAULT_GLASS_TINT = "#0041c2";
export const DEFAULT_GLASS_PRESS_TINT = "#00bbff";

/**
 * Chromium is the only engine that renders SVG filters inside `backdrop-filter`.
 * Everywhere else we fall back to a frosted blur so the button still looks like glass.
 */
const getServerBoolean = () => false;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(listener: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function supportsRefraction() {
  if (typeof navigator === "undefined") return false;
  // Edge, Opera and Brave also report "Chrome/".
  return /Chrome\//.test(navigator.userAgent);
}

const subscribeStatic = () => () => {};

export function useGlassRefraction() {
  return useSyncExternalStore(subscribeStatic, supportsRefraction, getServerBoolean);
}

export function useGlassReducedMotion() {
  return useSyncExternalStore(subscribeMotion, prefersReducedMotion, getServerBoolean);
}

/**
 * Paints a displacement map for a pill of w×h px. Neutral grey (128,128) leaves the page alone;
 * inside the bezel, the red/green channels push the sampled pixel inward, strongest at the rim.
 */
export function buildDisplacementMap(w: number, h: number, bezel: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(canvas.width, canvas.height);
  const r = canvas.height / 2;

  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const cx = Math.min(Math.max(px, r), canvas.width - r);
      const dx = px - cx;
      const dy = py - r;
      const d = Math.hypot(dx, dy) || 1e-6;
      const inside = r - d; // distance to the edge
      let mx = 0;
      let my = 0;
      if (inside >= 0 && inside < bezel) {
        const t = 1 - inside / bezel; // 1 at the rim, 0 at the bezel's inner edge
        const m = Math.pow(t, 2.2); // convex squircle-ish falloff
        mx = -(dx / d) * m;
        my = -(dy / d) * m;
      }
      const i = (y * canvas.width + x) * 4;
      img.data[i] = 128 + mx * 127;
      img.data[i + 1] = 128 + my * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

export function GlassDisplacementFilter({
  id, map, width, height, scale,
}: {
  id: string;
  map: string;
  width: number;
  height: number;
  scale: number;
}) {
  return (
    <svg aria-hidden focusable="false" width="0" height="0"
      style={{ position: "absolute", pointerEvents: "none" }}>
      <filter id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse"
        x="0" y="0" width={width} height={height} colorInterpolationFilters="sRGB">
        <feImage href={map} width={width} height={height} preserveAspectRatio="none" result="map" />
        <feDisplacementMap in="SourceGraphic" in2="map" scale={scale}
          xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
