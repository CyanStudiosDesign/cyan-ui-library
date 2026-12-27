"use client";

import React, { useState } from "react";
import { cn } from "@/lib/cn";

export interface RadarSeries {
  name: string;
  values: number[];
  color?: string;
}

export interface RadarChartProps {
  axes: string[];
  series: RadarSeries[];
  max?: number;
  size?: number;
  gridRings?: number;
  showDots?: boolean;
  fillOpacity?: number;
  className?: string;
}

const DEFAULT_SERIES_COLORS = ["#38bdf8", "#a855f7", "#22c55e"];

export function RadarChart({
  axes,
  series,
  max = 100,
  size = 250,
  gridRings = 4,
  showDots = true,
  fillOpacity = 0.25,
  className,
}: RadarChartProps) {
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.34;
  const count = Math.max(3, axes.length);

  const getPoint = (axisIdx: number, ratio: number) => {
    const angle = (Math.PI * 2 * axisIdx) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius * ratio,
      y: cy + Math.sin(angle) * radius * ratio,
    };
  };

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Concentric web rings */}
        {Array.from({ length: gridRings }, (_, ringIdx) => {
          const rRatio = (ringIdx + 1) / gridRings;
          const points = axes
            .map((_, i) => {
              const pt = getPoint(i, rRatio);
              return `${pt.x},${pt.y}`;
            })
            .join(" ");
          return (
            <polygon
              key={ringIdx}
              points={points}
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis spokes & labels */}
        {axes.map((label, i) => {
          const end = getPoint(i, 1);
          const labelPt = getPoint(i, 1.22);
          return (
            <g key={label}>
              <line
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="var(--color-border)"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="currentColor"
                className={cn(
                  "text-[11px] font-medium transition-colors",
                  hoveredAxis === i ? "text-fg font-semibold" : "text-fg-muted",
                )}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Data polygons */}
        {series.map((s, sIdx) => {
          const color = s.color ?? DEFAULT_SERIES_COLORS[sIdx % DEFAULT_SERIES_COLORS.length];
          const pts = axes.map((_, i) => {
            const val = s.values[i] ?? 0;
            return getPoint(i, Math.min(1, Math.max(0, val / max)));
          });
          const pointsAttr = pts.map((p) => `${p.x},${p.y}`).join(" ");

          return (
            <g key={s.name}>
              <polygon
                points={pointsAttr}
                fill={color}
                fillOpacity={fillOpacity}
                stroke={color}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {showDots &&
                pts.map((p, i) => (
                  <g
                    key={i}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredAxis(i)}
                    onMouseLeave={() => setHoveredAxis(null)}
                  >
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={14}
                      fill="transparent"
                    />
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={hoveredAxis === i ? 4.5 : 3}
                      fill={color}
                      className="pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.34,1.38,0.64,1)]"
                    />
                  </g>
                ))}
            </g>
          );
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
        {series.map((s, idx) => {
          const color = s.color ?? DEFAULT_SERIES_COLORS[idx % DEFAULT_SERIES_COLORS.length];
          return (
            <div key={s.name} className="flex items-center gap-1.5 text-fg-muted">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
              <span>
                {s.name}
                {hoveredAxis !== null ? `: ${s.values[hoveredAxis] ?? 0}` : ""}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RadarChart;
