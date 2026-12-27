"use client";

import React, { useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface ScatterPoint {
  x: number;
  y: number;
  size?: number;
  label?: string;
}

export interface ScatterSeries {
  name: string;
  color?: string;
  points: ScatterPoint[];
}

export interface ScatterChartProps {
  title?: string;
  series: ScatterSeries[];
  showGrid?: boolean;
  dotSize?: number;
  height?: number;
  className?: string;
}

const DEFAULT_COLORS = ["#38bdf8", "#a855f7", "#22c55e"];

export function ScatterChart({
  title = "Engagement vs. Retention",
  series,
  showGrid = true,
  dotSize = 5,
  height = 190,
  className,
}: ScatterChartProps) {
  const [hovered, setHovered] = useState<{ sIdx: number; pIdx: number } | null>(null);
  const reduced = useReducedMotion();

  const width = 460;
  const padX = 28;
  const padTop = 16;
  const padBottom = 24;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const allPoints = series.flatMap((s) => s.points);
  const maxX = Math.max(10, ...allPoints.map((p) => p.x));
  const maxY = Math.max(10, ...allPoints.map((p) => p.y));

  const xFor = (x: number) => padX + (x / maxX) * innerW;
  const yFor = (y: number) => padTop + innerH - (y / maxY) * innerH;

  const activePoint =
    hovered !== null ? series[hovered.sIdx]?.points[hovered.pIdx] : null;
  const activeSeries = hovered !== null ? series[hovered.sIdx] : null;

  return (
    <div
      className={cn(
        "w-full rounded-radius-lg border border-border bg-surface p-4 shadow-sm select-none",
        className,
      )}
    >
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <div>
          <div className="text-sm font-medium text-fg">{title}</div>
          <div className="text-xs text-fg-subtle">
            {activePoint && activeSeries
              ? `${activeSeries.name}${activePoint.label ? ` · ${activePoint.label}` : ""}`
              : `${allPoints.length} data points`}
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs tabular-nums text-fg">
          {activePoint ? (
            <>
              <span className="text-fg-muted">X</span>
              <span className="font-semibold">
                <Counter value={activePoint.x} duration={0.3} />
              </span>
              <span className="text-fg-muted">Y</span>
              <span className="font-semibold">
                <Counter value={activePoint.y} duration={0.3} />
              </span>
            </>
          ) : (
            <span className="font-semibold">
              <Counter value={allPoints.length} duration={0.3} /> pts
            </span>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        onMouseLeave={() => setHovered(null)}
      >
        {showGrid &&
          [0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const y = padTop + t * innerH;
            const x = padX + t * innerW;
            return (
              <g key={i}>
                <line
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="var(--color-border)"
                  strokeDasharray="3 4"
                  strokeOpacity={0.55}
                />
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={padTop + innerH}
                  stroke="var(--color-border)"
                  strokeDasharray="3 4"
                  strokeOpacity={0.35}
                />
              </g>
            );
          })}

        {series.map((s, sIdx) => {
          const color = s.color ?? DEFAULT_COLORS[sIdx % DEFAULT_COLORS.length];
          return s.points.map((pt, pIdx) => {
            const cx = xFor(pt.x);
            const cy = yFor(pt.y);
            const r = pt.size ?? dotSize;
            const isActive = hovered?.sIdx === sIdx && hovered?.pIdx === pIdx;
            const isDimmed = hovered !== null && !isActive;

            return (
              <g
                key={`${s.name}-${pIdx}`}
                onMouseEnter={() => setHovered({ sIdx, pIdx })}
                className="cursor-pointer"
              >
                <circle cx={cx} cy={cy} r={12} fill="transparent" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isActive ? r + 3 : r}
                  fill={color}
                  fillOpacity={isActive ? 1 : isDimmed ? 0.25 : 0.78}
                  stroke={isActive ? "var(--color-canvas)" : "none"}
                  strokeWidth={2}
                  className="pointer-events-none"
                  style={{
                    transition: reduced
                      ? "none"
                      : "r 220ms cubic-bezier(0.34, 1.38, 0.64, 1), fill-opacity 160ms ease",
                  }}
                />
              </g>
            );
          });
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-fg-muted">
        {series.map((s, idx) => {
          const color = s.color ?? DEFAULT_COLORS[idx % DEFAULT_COLORS.length];
          return (
            <div key={s.name} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
              <span>{s.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ScatterChart;
