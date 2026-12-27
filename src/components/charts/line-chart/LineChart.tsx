"use client";

import React, { useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface LineSeries {
  name: string;
  data: number[];
  color?: string;
}

export interface LineChartProps {
  labels: string[];
  series: LineSeries[];
  curved?: boolean;
  showDots?: boolean;
  showGrid?: boolean;
  height?: number;
  className?: string;
}

const DEFAULT_LINE_COLORS = ["#38bdf8", "#a855f7", "#22c55e"];

function buildLinePath(pts: Array<{ x: number; y: number }>, curved: boolean): string {
  if (pts.length === 0) return "";
  if (!curved || pts.length < 2) {
    return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  }
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export function LineChart({
  labels,
  series,
  curved = true,
  showDots = true,
  showGrid = true,
  height = 190,
  className,
}: LineChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const width = 460;
  const padX = 20;
  const padTop = 16;
  const padBottom = 26;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const allVals = series.flatMap((s) => s.data);
  const maxVal = Math.max(1, ...allVals);
  const minVal = Math.min(0, ...allVals);
  const span = Math.max(1, maxVal - minVal);

  const xFor = (i: number) =>
    padX + (labels.length > 1 ? (i / (labels.length - 1)) * innerW : innerW / 2);
  const yFor = (v: number) => padTop + innerH - ((v - minVal) / span) * innerH;

  return (
    <div className={cn("w-full max-w-lg mx-auto flex flex-col gap-2 select-none", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs min-h-4">
        <span className="font-medium text-fg-muted">
          {hoverIdx !== null ? labels[hoverIdx] : "Trend"}
        </span>
        <div className="flex items-center gap-3">
          {series.map((s, idx) => {
            const color = s.color ?? DEFAULT_LINE_COLORS[idx % DEFAULT_LINE_COLORS.length];
            const val = hoverIdx !== null ? s.data[hoverIdx] : s.data.at(-1);
            return (
              <span key={s.name} className="flex items-center gap-1.5 text-fg-muted">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                <span>{s.name}:</span>
                <span className="font-mono font-semibold text-fg">
                  <Counter value={val ?? 0} duration={0.3} />
                </span>
              </span>
            );
          })}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
      >
        {showGrid &&
          [0, 0.33, 0.66, 1].map((r, i) => {
            const y = padTop + innerH * r;
            return (
              <line
                key={i}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="var(--color-border)"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
            );
          })}

        <line
          x1={0}
          y1={padTop}
          x2={0}
          y2={padTop + innerH}
          stroke="var(--color-border-strong)"
          strokeWidth="1"
          style={{
            transform: `translateX(${xFor(hoverIdx ?? 0)}px)`,
            opacity: hoverIdx !== null ? 1 : 0,
            transition: reduced
              ? "none"
              : "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease",
          }}
        />

        {series.map((s, sIdx) => {
          const color = s.color ?? DEFAULT_LINE_COLORS[sIdx % DEFAULT_LINE_COLORS.length];
          const pts = s.data.map((v, i) => ({ x: xFor(i), y: yFor(v) }));
          const d = buildLinePath(pts, curved);

          return (
            <g key={s.name}>
              <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {showDots &&
                pts.map((p, i) => (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r={hoverIdx === i ? 4.5 : 3}
                    fill={color}
                    stroke="var(--color-surface)"
                    strokeWidth="1.5"
                  />
                ))}
            </g>
          );
        })}

        {labels.map((lbl, i) => {
          const step = labels.length > 1 ? innerW / (labels.length - 1) : innerW;
          const x = xFor(i);
          return (
            <g key={lbl}>
              <text
                x={x}
                y={height - 6}
                textAnchor="middle"
                fill="currentColor"
                className={cn(
                  "text-[11px] font-medium",
                  hoverIdx === i ? "text-fg" : "text-fg-subtle",
                )}
              >
                {lbl}
              </text>
              <rect
                x={x - step / 2}
                y={padTop}
                width={step}
                height={innerH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(i)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default LineChart;
