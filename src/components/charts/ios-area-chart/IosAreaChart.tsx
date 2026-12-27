"use client";

import React, { useId, useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";

export interface IosAreaChartPoint {
  label: string;
  value: number;
}

export interface IosAreaChartProps {
  data: IosAreaChartPoint[];
  accentColor?: string;
  curved?: boolean;
  showDots?: boolean;
  height?: number;
  className?: string;
}

function buildSpline(pts: Array<{ x: number; y: number }>, curved: boolean): string {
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

export function IosAreaChart({
  data,
  accentColor = "#22c55e",
  curved = true,
  showDots = false,
  height = 180,
  className,
}: IosAreaChartProps) {
  const gradId = `ios-area-${useId().replace(/:/g, "")}`;
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 460;
  const padX = 12;
  const padTop = 14;
  const padBottom = 24;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const vals = data.map((d) => d.value);
  const maxVal = Math.max(1, ...vals);
  const minVal = Math.min(...vals);
  const span = Math.max(1, maxVal - minVal);

  const pts = data.map((d, i) => ({
    x: padX + (data.length > 1 ? (i / (data.length - 1)) * innerW : innerW / 2),
    y: padTop + innerH - ((d.value - minVal) / span) * innerH,
  }));

  const linePath = buildSpline(pts, curved);
  const areaPath = pts.length
    ? `${linePath} L ${pts[pts.length - 1].x} ${padTop + innerH} L ${pts[0].x} ${padTop + innerH} Z`
    : "";

  const activePoint = hoverIdx !== null ? data[hoverIdx] : data.at(-1);
  const firstVal = data[0]?.value ?? 0;
  const delta = activePoint ? activePoint.value - firstVal : 0;
  const activePt = hoverIdx !== null ? pts[hoverIdx] : null;

  return (
    <div className={cn("w-full max-w-lg mx-auto flex flex-col gap-2 select-none", className)}>
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-xs font-medium text-fg-muted">
            {activePoint?.label ?? ""}
          </span>
          <div className="text-2xl font-bold tabular-nums text-fg">
            <Counter
              value={activePoint?.value ?? 0}
              decimals={2}
              prefix="$"
              duration={0.35}
            />
          </div>
        </div>
        <span
          className="text-xs font-semibold tabular-nums"
          style={{ color: accentColor }}
        >
          {delta >= 0 ? "+" : ""}
          {delta.toFixed(2)}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.38" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {areaPath && <path d={areaPath} fill={`url(#${gradId})`} />}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        <g
          style={{
            opacity: activePt ? 1 : 0,
            transition: "opacity 180ms ease",
          }}
        >
          {activePt && (
            <>
              <line
                x1={activePt.x}
                y1={padTop}
                x2={activePt.x}
                y2={padTop + innerH}
                stroke="var(--color-border-strong)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={activePt.x}
                cy={activePt.y}
                r={5}
                fill={accentColor}
                stroke="var(--color-surface)"
                strokeWidth="2"
                className="transition-all duration-200 ease-[cubic-bezier(0.34,1.38,0.64,1)]"
              />
            </>
          )}
        </g>

        {showDots &&
          pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={2.5} fill={accentColor} />
          ))}

        {data.map((d, i) => {
          const step = data.length > 1 ? innerW / (data.length - 1) : innerW;
          const x = pts[i]?.x ?? padX;
          return (
            <g key={`${d.label}-${i}`}>
              <text
                x={x}
                y={height - 4}
                textAnchor="middle"
                fill="currentColor"
                className={cn(
                  "text-[10px] font-medium transition-colors duration-150",
                  hoverIdx === i ? "text-fg" : "text-fg-subtle",
                )}
              >
                {d.label}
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

export default IosAreaChart;
