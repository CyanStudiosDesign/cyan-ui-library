"use client";

import { useEffect, useRef } from "react";
import { useFeelTempo, type FeelTempo } from "./feel";

type Options = {
  open: boolean;
  side: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  effect?: boolean;
  duration?: number;
  gap?: number;
  /** Progress (0..1) at which the surface starts fading in (default 0). */
  fadeFrom?: number;
  /** Adds a light damped wavy bounce near the end of the emerge (default false). */
  wavyBounce?: boolean;
  /** Optional tempo override ("default" | "quick" | "reduced"). */
  tempo?: FeelTempo;
};

const NECK_FROM = 0.22; // progress at which the neck starts to stretch
const SNAP = 0.72; // progress at which it breaks
const RECOIL = 0.22; // how long the two broken ends take to pull back

const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
// Slow start, slight overshoot. Closing runs the same curve backwards.
const swell = (t: number) => t * t * (3 - 2 * t) + 0.6 * t * t * t * (1 - t);

/** Grows a surface out of its positioned parent. The surface must be `absolute left-0 top-0`. */
export function useLiquidEmerge({
  open,
  side,
  align = "center",
  effect = true,
  duration = 460,
  gap = 10,
  fadeFrom = 0,
  wavyBounce = false,
  tempo,
}: Options) {
  const { multiplier } = useFeelTempo(tempo);
  const effectiveDuration = Math.round(duration * multiplier);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const neckRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const surface = surfaceRef.current;
    const content = contentRef.current;
    const neck = neckRef.current;
    const host = surface?.offsetParent as HTMLElement | null;
    if (!surface || !content || !neck || !host) return;

    const vertical = side === "top" || side === "bottom";
    const sign = side === "top" || side === "left" ? -1 : 1;

    const draw = (p: number) => {
      const W = host.offsetWidth;
      const H = host.offsetHeight;
      const w = surface.offsetWidth;
      const h = surface.offsetHeight;
      const depth = vertical ? h : w;
      const cross = vertical ? w : h;
      const hostCross = vertical ? W : H;

      const baseEased = swell(p);
      const jiggle =
        wavyBounce && open && p > 0.55 && p < 1
          ? Math.sin((p - 0.55) * Math.PI * 4.5) * Math.pow(Math.max(0, 1 - p), 0.7)
          : 0;
      const eased = baseEased;
      // Centred surfaces bud from a point; aligned ones swell from the trigger's width.
      const depthScale =
        lerp(align === "center" ? 0.4 : 0.3, 1, eased) + jiggle * 0.06;
      const crossScale =
        lerp(
          align === "center" ? 0.4 : Math.min(1, hostCross / cross),
          1,
          eased
        ) -
        jiggle * 0.045;
      const sx = vertical ? crossScale : depthScale;
      const sy = vertical ? depthScale : crossScale;
      const near = lerp(-8, gap, eased) + jiggle * 5; // trigger edge to surface edge

      // u points away from the trigger, v runs along its edge.
      const edge = sign < 0 ? 0 : vertical ? H : W;
      const mid = hostCross / 2;
      const point = (u: number, v: number) =>
        vertical ? [mid + v, edge + sign * u] : [edge + sign * u, mid + v];

      const along = edge + sign * (near + (depth * depthScale) / 2);
      const targetAcross =
        align === "center"
          ? mid
          : align === "end"
            ? hostCross - cross / 2
            : cross / 2;
      const across = lerp(mid, targetAcross, eased);
      const cx = vertical ? across : along;
      const cy = vertical ? along : across;

      surface.style.transformOrigin = "center center";
      surface.style.transform = `translate(${cx - w / 2}px, ${
        cy - h / 2
      }px) scale(${sx}, ${sy})`;
      if (fadeFrom > 0) {
        const fadeEnd = Math.min(1, fadeFrom + 0.45);
        surface.style.opacity =
          p <= fadeFrom
            ? "0"
            : p < fadeEnd
              ? String((p - fadeFrom) / (fadeEnd - fadeFrom))
              : "";
      } else {
        surface.style.opacity = p < 0.2 ? String(p * 5) : "";
      }
      surface.style.visibility = p > 0 ? "visible" : "hidden";
      content.style.opacity =
        p < 1 ? String(clamp01((p - Math.max(0.45, fadeFrom)) / (1 - Math.max(0.45, fadeFrom)))) : "";
      if (p > 0) surface.dispatchEvent(new Event("glass-measure"));

      const stretch = clamp01((p - NECK_FROM) / (SNAP - NECK_FROM));
      const recoil = 1 - clamp01((p - SNAP) / RECOIL);
      if (!effect || near <= 0 || recoil === 0) {
        neck.style.display = "none";
        return;
      }

      const base = Math.min(hostCross, cross * crossScale) * 0.45;
      const waist = base * (1 - 2 * stretch); // the middle reaches zero at the break
      const end = near + 1; // overlap by 1px to hide the seam
      const [x1, y1] = point(0, -base);
      const [x2, y2] = point(end, base);
      const left = Math.min(x1, x2);
      const top = Math.min(y1, y2);
      const at = (u: number, v: number) => {
        const [x, y] = point(u, v);
        return `${x - left} ${y - top}`;
      };
      const tip = (end / 2) * recoil;
      const half = base * recoil;
      const path =
        p < SNAP
          ? `M ${at(0, -base)} Q ${at(end / 2, -waist)} ${at(
              end,
              -base
            )} L ${at(end, base)} Q ${at(end / 2, waist)} ${at(0, base)} Z`
          : `M ${at(0, -half)} Q ${at(tip / 2, 0)} ${at(tip, 0)} Q ${at(
              tip / 2,
              0
            )} ${at(0, half)} Z ` +
            `M ${at(end, -half)} Q ${at(end - tip / 2, 0)} ${at(
              end - tip,
              0
            )} Q ${at(end - tip / 2, 0)} ${at(end, half)} Z`;

      Object.assign(neck.style, {
        display: "block",
        left: `${left}px`,
        top: `${top}px`,
        width: `${Math.abs(x2 - x1)}px`,
        height: `${Math.abs(y2 - y1)}px`,
        clipPath: `path("${path}")`,
      });
      neck.dispatchEvent(new Event("glass-measure"));
    };

    const target = open ? 1 : 0;
    const instant =
      !effect ||
      effectiveDuration <= 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const step = instant
        ? 1
        : Math.max(0, now - last) / Math.max(1, effectiveDuration);
      last = now;
      progress.current = open
        ? Math.min(target, progress.current + step)
        : Math.max(target, progress.current - step);
      draw(progress.current);
      if (progress.current !== target) frame = requestAnimationFrame(tick);
    };

    tick(last);
    return () => cancelAnimationFrame(frame);
  }, [open, side, align, effect, effectiveDuration, gap, fadeFrom, wavyBounce]);

  return { surfaceRef, contentRef, neckRef };
}
