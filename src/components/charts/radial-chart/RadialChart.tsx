"use client";

import React, { useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface RadialChartItem {
  label: string;
  value: number;
  max?: number;
  color?: string;
}

export interface RadialChartProps {
  data: RadialChartItem[];
  variant?: "multi" | "single";
  size?: number;
  strokeWidth?: number;
  roundedCaps?: boolean;
  showCenter?: boolean;
  showLegend?: boolean;
  centerLabel?: string;
  className?: string;
}

const DEFAULT_COLORS = [
  "var(--color-primary)",
  "#22c55e",
  "#38bdf8",
  "#f59e0b",
];

export function RadialChart({
  data,
  variant = "multi",
  size = 220,
  strokeWidth = 14,
  roundedCaps = true,
  showCenter = true,
  showLegend = true,
  centerLabel = "Total",
  className,
}: RadialChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const center = size / 2;
  const gap = 6;
  const items = variant === "single" ? data.slice(0, 1) : data;
  const effectiveStroke = variant === "single" ? Math.max(strokeWidth, 18) : strokeWidth;

  const avgPercent = items.length
    ? Math.round(
        items.reduce((acc, item) => acc + (item.value / (item.max ?? 100)) * 100, 0) /
          items.length,
      )
    : 0;

  const activeItem = hoveredIdx !== null ? items[hoveredIdx] : null;
  const displayPercent = activeItem
    ? Math.round((activeItem.value / (activeItem.max ?? 100)) * 100)
    : avgPercent;
  const displayLabel = activeItem
    ? activeItem.label
    : variant === "single" && items[0]
      ? items[0].label
      : centerLabel;

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          {items.map((item, idx) => {
            const r = center - effectiveStroke / 2 - idx * (effectiveStroke + gap) - 4;
            if (r <= 8) return null;
            const c = 2 * Math.PI * r;
            const pct = Math.min(1, Math.max(0, item.value / (item.max ?? 100)));
            const dashOffset = c * (1 - pct);
            const color = item.color ?? DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

            return (
              <g
                key={item.label}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
                style={{ opacity: isDimmed ? 0.35 : 1, transition: "opacity 200ms ease" }}
              >
                <circle
                  cx={center}
                  cy={center}
                  r={r}
                  fill="none"
                  stroke="var(--color-border)"
                  strokeOpacity={0.45}
                  strokeWidth={effectiveStroke}
                />
                <circle
                  cx={center}
                  cy={center}
                  r={r}
                  fill="none"
                  stroke={color}
                  strokeWidth={effectiveStroke}
                  strokeDasharray={c}
                  strokeDashoffset={dashOffset}
                  strokeLinecap={roundedCaps ? "round" : "butt"}
                  style={{
                    transition: reduced
                      ? "none"
                      : "stroke-dashoffset 760ms cubic-bezier(0.34, 1.32, 0.64, 1)",
                  }}
                />
              </g>
            );
          })}
        </svg>

        {showCenter && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold tabular-nums text-fg">
              <Counter value={displayPercent} suffix="%" duration={0.35} />
            </span>
            <span className="text-[11px] font-medium text-fg-muted transition-opacity duration-200">
              {displayLabel}
            </span>
          </div>
        )}
      </div>

      {showLegend && variant !== "single" && (
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          {items.map((item, idx) => {
            const color = item.color ?? DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
            return (
              <button
                key={item.label}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="flex items-center gap-1.5 text-fg-muted hover:text-fg transition-colors"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default RadialChart;
