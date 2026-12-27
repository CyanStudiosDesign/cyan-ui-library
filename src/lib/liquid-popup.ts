"use client";

import { useEffect, useRef } from "react";

type Options = {
  open: boolean;
  side: "bottom" | "right";
  effect?: boolean;
  duration?: number;
  gap?: number;
  /** Grow from a point (a zero-size anchor) instead of from a control. */
  point?: boolean;
  /** Expand from a thin horizontal line at the menu's start edge instead of the trigger. */
  startFromLine?: boolean;
  /** Starting progress fraction (0..1), e.g. 0.5 to start halfway. */
  startProgress?: number;
  /** Starting opacity (0..1), e.g. 0.5 to start at 50% opacity. */
  startOpacity?: number;
};

type Box = { x: number; y: number; w: number; h: number; r: number };
type Point = [number, number];

const CELL = 2.5; // outline resolution in px; smaller is smoother and costs more
const REACH = 36; // how far the two shapes pull on each other
const STAGGER = 0.045; // delay between items, as a share of the motion
const DOT = 18; // size of the droplet at a click point

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const swell = (t: number) => smooth(t) + 0.6 * t * t * t * (1 - t);

// Signed distance from a point to a rounded rectangle.
function distance(px: number, py: number, b: Box) {
  const r = Math.min(b.r, b.w / 2, b.h / 2);
  const qx = Math.abs(px - b.x - b.w / 2) - b.w / 2 + r;
  const qy = Math.abs(py - b.y - b.h / 2) - b.h / 2 + r;
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
    Math.min(Math.max(qx, qy), 0) -
    r
  );
}

// Outline of the two boxes melted together (marching squares over a smooth union).
export function outline(a: Box, b: Box, k: number, ripple = 0, phase = 0) {
  const pad = k / 4 + CELL * 2;
  // Snapped to the grid, so the outline does not shimmer from frame to frame.
  const x0 = Math.floor((Math.min(a.x, b.x) - pad) / CELL) * CELL;
  const y0 = Math.floor((Math.min(a.y, b.y) - pad) / CELL) * CELL;
  const cols = Math.ceil((Math.max(a.x + a.w, b.x + b.w) + pad - x0) / CELL);
  const rows = Math.ceil((Math.max(a.y + a.h, b.y + b.h) + pad - y0) / CELL);
  const stride = cols + 1;
  const field = new Float32Array(stride * (rows + 1));

  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const d1 = distance(x0 + i * CELL, y0 + j * CELL, a);
      const wave =
        ripple * Math.sin((x0 + i * CELL + y0 + j * CELL) / 16 - phase);
      const d2 = distance(x0 + i * CELL, y0 + j * CELL, b) - wave;
      const h = k > 0 ? Math.max(k - Math.abs(d1 - d2), 0) / k : 0;
      field[j * stride + i] = Math.min(d1, d2) - (h * h * k) / 4;
    }
  }

  const next = new Map<number, number>();
  const points = new Map<number, Point>();

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const corners: Point[] = [
        [i, j],
        [i + 1, j],
        [i + 1, j + 1],
        [i, j + 1],
      ];
      const hits: { id: number; leaving: boolean }[] = [];

      corners.forEach(([ax, ay], n) => {
        const [bx, by] = corners[(n + 1) % 4];
        const va = field[ay * stride + ax];
        const vb = field[by * stride + bx];
        if (va < 0 === vb < 0) return;
        // Neighbouring cells share an edge, so they share its id.
        const id =
          (Math.min(ay, by) * stride + Math.min(ax, bx)) * 2 +
          (ax === bx ? 1 : 0);
        const t = va / (va - vb);
        points.set(id, [
          x0 + lerp(ax, bx, t) * CELL,
          y0 + lerp(ay, by, t) * CELL,
        ]);
        hits.push({ id, leaving: va < 0 });
      });

      hits.forEach((hit, n) => {
        if (hit.leaving) next.set(hit.id, hits[(n + 1) % hits.length].id);
      });
    }
  }

  const loops: Point[][] = [];
  while (next.size) {
    let id = next.keys().next().value as number;
    const loop: Point[] = [];
    while (next.has(id)) {
      loop.push(points.get(id)!);
      const following = next.get(id)!;
      next.delete(id);
      id = following;
    }
    loops.push(loop);
  }
  return loops;
}

/**
 * Swells a surface out of the control before it, as one liquid body.
 * The control must be the first child of the surface's positioned parent.
 */
export function useLiquidPopup({
  open,
  side,
  effect = true,
  duration = 420,
  gap = 10,
  point = false,
  startFromLine = false,
  startProgress = 0,
  startOpacity = 1,
}: Options) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const surface = surfaceRef.current;
    const fill = fillRef.current;
    const rim = rimRef.current;
    const body = bodyRef.current;
    const host = surface?.offsetParent as HTMLElement | null;
    const anchor = host?.firstElementChild as HTMLElement | null;
    if (!surface || !fill || !rim || !body || !anchor) return;

    const items = Array.from(
      surface.querySelectorAll<HTMLElement>(
        '[role="menuitem"], [role="option"], hr, [data-emerge-item]'
      )
    ).filter(
      (item) => item.closest('[role="menu"], [role="listbox"]') === surface
    );

    const strength = 0.35; // how wavy it is; 1 is very bouncy

    const draw = (p: number) => {
      const moving = p > 0 && p < 1;
      const button: Box = {
        x: anchor.offsetLeft,
        y: anchor.offsetTop,
        w: anchor.offsetWidth,
        h: anchor.offsetHeight,
        r: parseFloat(getComputedStyle(anchor).borderTopLeftRadius) || 0,
      };
      const radius =
        parseFloat(getComputedStyle(surface).borderTopLeftRadius) || 12;
      const w = surface.offsetWidth;
      const h = surface.offsetHeight;
      const end = {
        x: side === "bottom" ? button.x : button.x + button.w + gap,
        y: side === "bottom" ? button.y + button.h + gap : button.y,
      };
      let start = button;
      let source = button;

      if (startFromLine) {
        start = { x: end.x, y: end.y, w, h: 2, r: radius };
        source = start;
      } else if (point) {
        // Stay inside the window: shift left, or open upwards.
        const at = anchor.getBoundingClientRect();
        end.x += Math.min(0, window.innerWidth - 8 - w - at.left);
        if (at.top + gap + h > window.innerHeight - 8)
          end.y = button.y - gap - h;

        const dot = (size: number): Box => ({
          x: button.x - size / 2,
          y: button.y - size / 2,
          w: size,
          h: size,
          r: size / 2,
        });
        start = dot(DOT);
        // The droplet left behind shrinks away, so nothing vanishes at the end.
        source = dot(DOT * (1 - smooth(clamp01((p - 0.4) / 0.45))));
      }

      // Once the neck breaks, the menu wobbles like jelly and eases to rest.
      const after = clamp01((p - 0.55) / 0.45);
      const wobble =
        Math.sin(after * Math.PI * 3) *
        (1 - after) ** 2 *
        smooth(clamp01(after * 4)) *
        strength;
      const jx = side === "right" ? wobble * 8 : 0;
      const jy = side === "bottom" ? wobble * 8 : 0;

      // Starts as the button itself (or startProgress of the way). Size leads position, which draws out the neck.
      const move = lerp(startProgress, 1, swell(clamp01(p / 0.85)));
      const grow = lerp(startProgress, 1, smooth(clamp01(p / 0.85)));
      const bw = lerp(start.w, w, grow) * (1 + wobble * 0.12);
      const bh = lerp(start.h, h, grow) * (1 - wobble * 0.12);
      const cx = lerp(start.x + start.w / 2, end.x + w / 2, move) + jx;
      const cy = lerp(start.y + start.h / 2, end.y + h / 2, move) + jy;
      const blob: Box = {
        x: cx - bw / 2,
        y: cy - bh / 2,
        w: bw,
        h: bh,
        r: lerp(start.r, radius, grow),
      };

      // Visible from the first frame of opening, so an item can take keyboard focus.
      surface.style.visibility = open || p > 0 ? "visible" : "hidden";
      surface.style.opacity =
        p < 1 && startOpacity < 1
          ? String(lerp(startOpacity, 1, smooth(clamp01(p / 0.55))))
          : "";
      surface.style.transform = `translate(${cx - w / 2}px, ${
        cy - h / 2
      }px) scale(${bw / w}, ${bh / h})`;
      // The fill takes over from the liquid only at rest, where both look the same.
      fill.style.opacity = p < 1 ? "0" : "";
      rim.style.opacity = p < 1 ? String(smooth(clamp01((p - 0.7) / 0.3))) : "";
      // Only the main trigger recoils. A submenu's row stays still under the pointer.
      anchor.style.translate =
        !point && side === "bottom" && wobble ? `0 ${-jy}px` : "";

      items.forEach((item, i) => {
        const t = clamp01((p - 0.5 - Math.min(i, 7) * STAGGER) / 0.18);
        item.style.opacity = t < 1 ? String(t) : "";
        item.style.translate = t < 1 ? `0 ${(1 - t) * -6}px` : "";
      });

      if (!moving) {
        body.style.display = "none";
        return;
      }

      // Ease the pull in, so nothing bulges on the first frame, then let go.
      const k =
        REACH * clamp01(p / 0.15) * lerp(1, 0.2, clamp01((p - 0.35) / 0.4));
      const loops = outline(
        source,
        blob,
        k,
        2.5 * strength * Math.sin(Math.PI * p),
        p * 14
      );
      const all = loops.flat();
      const left = Math.min(...all.map(([x]) => x));
      const top = Math.min(...all.map(([, y]) => y));
      const local = (x: number, y: number) =>
        `${(x - left).toFixed(1)} ${(y - top).toFixed(1)}`;

      // The button is cut out, so the liquid flows from behind it.
      const { x, y, w: aw, h: ah } = button;
      const r = Math.min(button.r, aw / 2, ah / 2);
      const hole =
        `M ${local(x + r, y)} L ${local(
          x + aw - r,
          y
        )} A ${r} ${r} 0 0 1 ${local(x + aw, y + r)} ` +
        `L ${local(x + aw, y + ah - r)} A ${r} ${r} 0 0 1 ${local(
          x + aw - r,
          y + ah
        )} ` +
        `L ${local(x + r, y + ah)} A ${r} ${r} 0 0 1 ${local(x, y + ah - r)} ` +
        `L ${local(x, y + r)} A ${r} ${r} 0 0 1 ${local(x + r, y)} Z`;
      const shape = loops
        .map((loop) => `M ${loop.map((pt) => local(...pt)).join(" L ")} Z`)
        .join(" ");

      Object.assign(body.style, {
        display: "block",
        left: `${left}px`,
        top: `${top}px`,
        width: `${Math.max(...all.map(([px]) => px)) - left}px`,
        height: `${Math.max(...all.map(([, py]) => py)) - top}px`,
        opacity: String(lerp(startOpacity < 1 ? startOpacity : 0, 1, clamp01(p * 8))),
        clipPath: `path(evenodd, "${shape} ${point ? "" : hole}")`,
      });
    };

    const target = open ? 1 : 0;
    const instant =
      !effect || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const step = instant ? 1 : Math.max(0, now - last) / duration;
      last = now;
      progress.current = open
        ? Math.min(target, progress.current + step)
        : Math.max(target, progress.current - step);
      draw(progress.current);
      if (progress.current !== target) frame = requestAnimationFrame(tick);
    };

    tick(last);
    return () => cancelAnimationFrame(frame);
  });

  return { surfaceRef, fillRef, rimRef, bodyRef };
}
