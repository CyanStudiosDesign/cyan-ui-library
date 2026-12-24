"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";

type Surface = {
  owner: HTMLElement;
  scope: Element | null;
  rect: DOMRect;
  color: string;
  image: string;
  clear: boolean;
};

type Point = { x: number; y: number };
type Bridge = {
  path: string;
  outline: string;
  angle: number;
  opacity: number;
  joins: [Point, Point];
  rimRadius: number;
};

function capsuleDistance(rect: DOMRect, radius: number, x: number, y: number) {
  const centerX = Math.min(
    rect.right - radius,
    Math.max(rect.left + radius, x)
  );
  const centerY = Math.min(
    rect.bottom - radius,
    Math.max(rect.top + radius, y)
  );
  return Math.hypot(x - centerX, y - centerY);
}

function closestSpines(a: DOMRect, b: DOMRect, ar: number, br: number) {
  const ax = Math.min(a.right - ar, Math.max(a.left + ar, b.left + br));
  const bx = Math.min(b.right - br, Math.max(b.left + br, ax));
  const ay = Math.min(a.bottom - ar, Math.max(a.top + ar, b.top + br));
  const by = Math.min(b.bottom - br, Math.max(b.top + br, ay));
  return { ax, ay, dx: bx - ax, dy: by - ay };
}

function getBridge(a: DOMRect, b: DOMRect, range: number): Bridge | undefined {
  const ar = Math.min(a.width, a.height) / 2;
  const br = Math.min(b.width, b.height) / 2;
  const { ax, ay, dx, dy } = closestSpines(a, b, ar, br);
  const distance = Math.hypot(dx, dy);
  const gap = distance - ar - br;
  if (gap > range || distance <= Math.abs(ar - br)) return;

  const ux = dx / distance;
  const uy = dy / distance;
  const strength = Math.log(2) / Math.log1p(range / (ar + br));
  const falloff = Math.min(16, Math.max(2, strength));
  // Like the metaball shader, each body contributes an inverse-distance
  // power field. Here the distance is to a capsule's spine, so the resting
  // shape stays a pill. The surface is the contour where the sum reaches 1.
  function field(x: number, y: number) {
    const px = ax + ux * x - uy * y;
    const py = ay + uy * x + ux * y;
    return (
      (ar / Math.max(0.01, capsuleDistance(a, ar, px, py))) ** falloff +
      (br / Math.max(0.01, capsuleDistance(b, br, px, py))) ** falloff
    );
  }

  const balance = (ar / br) ** (falloff / (falloff + 1));
  const neck = (distance * balance) / (1 + balance);
  const neckField = field(neck, 0);
  if (neckField <= 1) return;

  const start = Math.max(0, ar - Math.min(ar * 0.68, range + 4));
  const end = distance - br + Math.min(br * 0.68, range + 4);
  if (end <= start) return;
  const rows = Math.max(8, Math.ceil((end - start) / 1.45));
  const bound = Math.max(ar, br) + range + 3;
  const top: string[] = [];
  const bottom: string[] = [];

  function contour(x: number, direction: number) {
    let inside = 0;
    let outside = bound;
    for (let i = 0; i < 11; i++) {
      const y = (inside + outside) / 2;
      if (field(x, y * direction) >= 1) inside = y;
      else outside = y;
    }
    const y = (direction * (inside + outside)) / 2;
    return `${(ax + ux * x - uy * y).toFixed(2)} ${(
      ay +
      uy * x +
      ux * y
    ).toFixed(2)}`;
  }

  for (let i = 0; i <= rows; i++) {
    const x = start + ((end - start) * i) / rows;
    top.push(contour(x, -1));
    bottom.push(contour(x, 1));
  }
  bottom.reverse();
  const leading = `M ${top.join(" L ")}`;
  const trailing = bottom.join(" L ");
  return {
    path: `${leading} L ${trailing} Z`,
    outline: `${leading} M ${trailing}`,
    angle: Math.atan2(dy, dx) + Math.PI / 2,
    opacity: Math.min(1, (neckField - 1) * 14),
    joins: [
      { x: ax + ux * ar, y: ay + uy * ar },
      { x: ax + ux * (distance - br), y: ay + uy * (distance - br) },
    ],
    // Reaches the points where the bridge meets each surface.
    rimRadius: Math.sqrt(
      2 * Math.min(ar, br) * Math.min(Math.min(ar, br) * 0.68, range + 4)
    ),
  };
}

// A surface can connect to one neighbor inside its own group and another
// in an outer group. Keep both rim masks until their respective joins end.
const rimMasks = new WeakMap<HTMLElement, Map<HTMLElement, string>>();

function setRimMask(owner: HTMLElement, group: HTMLElement, value?: string) {
  const masks = rimMasks.get(owner) ?? new Map<HTMLElement, string>();
  if (value) masks.set(group, value);
  else masks.delete(group);

  if (masks.size) {
    rimMasks.set(owner, masks);
    owner.style.setProperty(
      "--glass-merge-rim-mask",
      [...masks.values()].join(", ")
    );
  } else {
    rimMasks.delete(owner);
    owner.style.removeProperty("--glass-merge-rim-mask");
  }
}

const svgNamespace = "http://www.w3.org/2000/svg";

function createBridge(layer: HTMLElement) {
  const fill = document.createElement("span");
  const rim = document.createElementNS(svgNamespace, "svg");
  const edge = document.createElementNS(svgNamespace, "path");
  fill.style.cssText = "position:absolute;inset:0";
  rim.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;overflow:visible";
  edge.setAttribute("fill", "none");
  edge.setAttribute("stroke", "rgb(255 255 255 / .24)");
  edge.setAttribute("stroke-width", "1");
  rim.append(edge);
  layer.append(fill, rim);
  return { fill, rim, edge };
}

export interface WavyMergeGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Distance between surfaces, in pixels, at which the glass begins to join. */
  mergeDistance?: number;
  as?: "div" | "span";
}

/** Lets nearby glass buttons join visually while keeping each action independent. */
export function WavyMergeGroup({
  children,
  className,
  mergeDistance = 12,
  as: Element = "div",
  ...props
}: WavyMergeGroupProps) {
  const groupRef = useRef<HTMLElement>(null);
  const layerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    const layer = layerRef.current;
    if (!group || !layer || !(mergeDistance > 0)) return;

    const range = Math.min(mergeDistance, 32);
    const bridges: ReturnType<typeof createBridge>[] = [];
    let masked = new Set<HTMLElement>();
    let frame = 0;

    function draw() {
      if (!group || !layer) return;
      frame = 0;
      const origin = layer.getBoundingClientRect();
      // The group may be scaled while pressed; draw in its own, unscaled pixels.
      const scale = layer.offsetWidth ? origin.width / layer.offsetWidth : 1;
      const surfaces: Surface[] = [];
      const members = group.querySelectorAll<HTMLElement>(
        "[data-glass-merge-surface]"
      );
      for (const member of members) {
        const scope = member.closest("[data-glass-merge-group]");
        const owner = member.closest<HTMLElement>("[data-glass-button]");
        if (!owner) continue;
        const style = getComputedStyle(member);
        const { left, top, width, height } = member.getBoundingClientRect();
        if (
          !width ||
          !height ||
          style.visibility === "hidden" ||
          Number(style.opacity) < 0.8
        )
          continue;
        const clear = owner.getAttribute("data-material") === "clear";
        const color =
          clear || member !== owner
            ? style.getPropertyValue("--glass-merge-color").trim() ||
              style.backgroundColor
            : style.backgroundColor;
        surfaces.push({
          owner,
          scope,
          color,
          clear,
          image: style.backgroundImage,
          rect: new DOMRect(
            (left - origin.left) / scale,
            (top - origin.top) / scale,
            width / scale,
            height / scale
          ),
        });
      }

      const masks = new Map<HTMLElement, string[]>();
      function maskRim(
        surface: Surface,
        point: Point,
        radius: number,
        opacity: number
      ) {
        const { x, y, width, height } = surface.rect;
        const cx = (((point.x - x) / width) * 100).toFixed(1);
        const cy = (((point.y - y) / height) * 100).toFixed(1);
        const mask = `radial-gradient(circle ${radius.toFixed(
          1
        )}px at ${cx}% ${cy}%, rgba(0,0,0,${1 - opacity}) 90%, #000 100%)`;
        const regions = masks.get(surface.owner) ?? [];
        regions.push(mask);
        masks.set(surface.owner, regions);
      }

      let visible = 0;
      for (let i = 0; i < surfaces.length; i++) {
        const a = surfaces[i];
        for (let j = i + 1; j < surfaces.length; j++) {
          const b = surfaces[j];
          if (a.owner === b.owner || (a.scope === b.scope && a.scope !== group))
            continue;
          const bridge = getBridge(a.rect, b.rect, range);
          if (!bridge) continue;
          const bridgeNodes = bridges[visible] ?? createBridge(layer);
          bridges[visible++] = bridgeNodes;
          const { fill, rim, edge } = bridgeNodes;
          fill.hidden = false;
          rim.style.display = "";
          fill.style.opacity = rim.style.opacity = String(bridge.opacity);
          fill.style.clipPath = `path("${bridge.path}")`;
          // Same shading as the surfaces it joins, lined up with them, so no band shows.
          const sameShade =
            !a.clear && !b.clear && a.image !== "none" && a.image === b.image;
          fill.style.background = sameShade
            ? `${a.image} 0 ${a.rect.top}px / 100% ${a.rect.height}px`
            : `linear-gradient(${bridge.angle}rad, ${a.color}, ${b.color})`;
          fill.style.backdropFilter =
            a.clear || b.clear ? "blur(3px) saturate(1.25)" : "";
          edge.setAttribute("d", bridge.outline);
          maskRim(a, bridge.joins[0], bridge.rimRadius, bridge.opacity);
          maskRim(b, bridge.joins[1], bridge.rimRadius, bridge.opacity);
        }
      }
      for (const owner of masked) {
        if (!masks.has(owner)) setRimMask(owner, layer);
      }
      for (const [owner, regions] of masks)
        setRimMask(owner, layer, regions.join(", "));
      masked = new Set(masks.keys());
      for (const { fill, rim } of bridges.slice(visible)) {
        fill.hidden = true;
        rim.style.display = "none";
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const observer = new ResizeObserver(schedule);
    const observeMembers = () => {
      observer.disconnect();
      observer.observe(group);
      group
        .querySelectorAll("[data-glass-button]")
        .forEach((button) => observer.observe(button));
      schedule();
    };
    const mutations = new MutationObserver((records) => {
      if (records.some((record) => !layer.contains(record.target)))
        observeMembers();
    });
    mutations.observe(group, { childList: true, subtree: true });
    observeMembers();
    group.addEventListener("cyan-wavy-motion", schedule);
    group.addEventListener("transitionend", schedule);
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mutations.disconnect();
      group.removeEventListener("cyan-wavy-motion", schedule);
      group.removeEventListener("transitionend", schedule);
      window.removeEventListener("resize", schedule);
      for (const owner of masked) setRimMask(owner, layer);
      layer.replaceChildren();
    };
  }, [mergeDistance]);

  return (
    <Element
      {...props}
      ref={(element) => {
        groupRef.current = element;
      }}
      data-glass-merge-group=""
      className={`relative isolate ${className ?? ""}`}
    >
      <span
        ref={layerRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      />
      {children}
    </Element>
  );
}
