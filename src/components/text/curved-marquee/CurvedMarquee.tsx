"use client";

import React, {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export type CurvedMarqueeShape = "wave" | "circle" | "infinity" | "arch" | "line";
export type CurvedMarqueeDirection = "forward" | "reverse";

export interface CurvedMarqueeProps {
  text?: string;
  shape?: CurvedMarqueeShape;
  path?: string;
  speed?: number;
  direction?: CurvedMarqueeDirection;
  separator?: string;
  curviness?: number;
  tilt?: number;
  cross?: boolean;
  crossColor?: string;
  crossAngle?: number;
  draggable?: boolean;
  scrollBoost?: number;
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
  outline?: boolean;
  outlineWidth?: number;
  color?: string;
  className?: string;
}

function buildPath(shape: CurvedMarqueeShape, curviness: number): string {
  const amp = Math.max(0, curviness);
  const midY = 260;

  switch (shape) {
    case "line":
      return `M -200 ${midY} L 1400 ${midY}`;
    case "arch":
      return `M -120 ${midY + amp * 0.6} Q 600 ${midY - amp * 1.6} 1320 ${midY + amp * 0.6}`;
    case "circle": {
      const r = Math.max(80, Math.min(220, amp * 1.8));
      return `M 600 ${midY - r} A ${r} ${r} 0 1 1 599.9 ${midY - r} Z`;
    }
    case "infinity": {
      const rx = Math.max(160, Math.min(360, amp * 2.8));
      const ry = Math.max(70, Math.min(180, amp * 1.3));
      return `M 600 ${midY} C ${600 + rx * 0.55} ${midY - ry * 1.4}, ${600 + rx} ${midY - ry * 0.7}, ${600 + rx} ${midY} C ${600 + rx} ${midY + ry * 0.7}, ${600 + rx * 0.55} ${midY + ry * 1.4}, 600 ${midY} C ${600 - rx * 0.55} ${midY - ry * 1.4}, ${600 - rx} ${midY - ry * 0.7}, ${600 - rx} ${midY} C ${600 - rx} ${midY + ry * 0.7}, ${600 - rx * 0.55} ${midY + ry * 1.4}, 600 ${midY} Z`;
    }
    case "wave":
    default:
      return `M -200 ${midY} Q 0 ${midY - amp} 200 ${midY} T 600 ${midY} T 1000 ${midY} T 1400 ${midY}`;
  }
}

export function CurvedMarquee({
  text = "React ✦ Bits",
  shape = "wave",
  path,
  speed = 90,
  direction = "forward",
  separator = "✦",
  curviness = 90,
  tilt = 0,
  cross = false,
  crossColor,
  crossAngle = 16,
  draggable = false,
  scrollBoost = 0,
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  uppercase = true,
  outline = false,
  outlineWidth = 1.5,
  color,
  className,
}: CurvedMarqueeProps) {
  const uid = useId().replace(/:/g, "");
  const primaryPathId = `cm-path-1-${uid}`;
  const crossPathId = `cm-path-2-${uid}`;
  const shadowId = `cm-shadow-${uid}`;
  const reduced = useReducedMotion();

  const pathRef1 = useRef<SVGPathElement>(null);
  const pathRef2 = useRef<SVGPathElement>(null);
  const textPathRef1 = useRef<SVGTextPathElement>(null);
  const textPathRef2 = useRef<SVGTextPathElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const resolvedPath = useMemo(
    () => path ?? buildPath(shape, curviness),
    [path, shape, curviness],
  );

  const phrase = useMemo(() => {
    const raw = uppercase ? text.toUpperCase() : text;
    const sep = separator ? ` ${separator} ` : " ";
    return Array.from({ length: 14 }, () => `${raw}${sep}`).join("");
  }, [text, uppercase, separator]);

  const animRef = useRef({
    offset: 0,
    velocityBoost: 0,
    scrollVel: 0,
    lastScrollY: 0,
    dragLastX: 0,
  });

  useEffect(() => {
    if (!scrollBoost || reduced) return;
    animRef.current.lastScrollY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - animRef.current.lastScrollY;
      animRef.current.lastScrollY = y;
      animRef.current.scrollVel += dy * scrollBoost * 0.45;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollBoost, reduced]);

  useEffect(() => {
    const p1 = pathRef1.current;
    const tp1 = textPathRef1.current;
    if (!p1 || !tp1) return;

    const len1 = Math.max(1, p1.getTotalLength());
    const dirSign = direction === "reverse" ? 1 : -1;
    let last = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const state = animRef.current;
      state.velocityBoost *= Math.pow(0.08, dt);
      state.scrollVel *= Math.pow(0.05, dt);

      const baseVel = reduced ? 0 : dirSign * speed;
      const totalVel = baseVel + state.velocityBoost + state.scrollVel;

      state.offset = ((state.offset + totalVel * dt) % len1 + len1) % len1;
      const pct1 = -((state.offset / len1) * 50);
      tp1.setAttribute("startOffset", `${pct1}%`);

      const p2 = pathRef2.current;
      const tp2 = textPathRef2.current;
      if (cross && p2 && tp2) {
        const pct2 = -(((len1 - state.offset) / len1) * 50);
        tp2.setAttribute("startOffset", `${pct2}%`);
      }

      if (!reduced || Math.abs(state.velocityBoost) > 0.5) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [speed, direction, cross, reduced, resolvedPath]);

  const primaryAngle = cross ? tilt - crossAngle / 2 : tilt;
  const secondaryAngle = tilt + crossAngle / 2;

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden select-none",
        draggable && (isDragging ? "cursor-grabbing" : "cursor-grab"),
        className,
      )}
      onPointerDown={(e) => {
        if (!draggable) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        animRef.current.dragLastX = e.clientX;
        setIsDragging(true);
      }}
      onPointerMove={(e) => {
        if (!draggable || !isDragging) return;
        const dx = e.clientX - animRef.current.dragLastX;
        animRef.current.dragLastX = e.clientX;
        animRef.current.offset -= dx * 1.4;
        animRef.current.velocityBoost = -dx * 14;
      }}
      onPointerUp={() => setIsDragging(false)}
      onPointerCancel={() => setIsDragging(false)}
    >
      <svg
        viewBox="0 0 1200 520"
        className="w-full h-auto block overflow-visible"
        aria-label={text}
      >
        <defs>
          <path id={primaryPathId} ref={pathRef1} d={resolvedPath} />
          <path id={crossPathId} ref={pathRef2} d={resolvedPath} />
          <filter id={shadowId} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodOpacity="0.25" />
          </filter>
        </defs>

        {cross && (
          <g transform={`rotate(${secondaryAngle} 600 260)`}>
            <text
              fontSize={fontSize}
              fontWeight={fontWeight}
              letterSpacing={letterSpacing}
              fill={outline ? "none" : crossColor ?? color ?? "currentColor"}
              fillOpacity={crossColor ? 1 : 0.45}
              stroke={outline ? crossColor ?? color ?? "currentColor" : "none"}
              strokeWidth={outline ? outlineWidth : 0}
              dominantBaseline="middle"
            >
              <textPath ref={textPathRef2} href={`#${crossPathId}`} startOffset="0%">
                {phrase}
              </textPath>
            </text>
          </g>
        )}

        <g
          transform={`rotate(${primaryAngle} 600 260)`}
          filter={cross ? `url(#${shadowId})` : undefined}
        >
          <text
            fontSize={fontSize}
            fontWeight={fontWeight}
            letterSpacing={letterSpacing}
            fill={outline ? "none" : color ?? "currentColor"}
            stroke={outline ? color ?? "currentColor" : "none"}
            strokeWidth={outline ? outlineWidth : 0}
            dominantBaseline="middle"
          >
            <textPath ref={textPathRef1} href={`#${primaryPathId}`} startOffset="0%">
              {phrase}
            </textPath>
          </text>
        </g>
      </svg>
    </div>
  );
}

export default CurvedMarquee;
