"use client";

import React, { useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface FunnelStage {
  label: string;
  value: number;
  color?: string;
}

export interface FunnelChartProps {
  title?: string;
  data: FunnelStage[];
  accentColor?: string;
  showConversion?: boolean;
  height?: number;
  className?: string;
}

export function FunnelChart({
  title = "Conversion Funnel",
  data,
  accentColor = "#8b5cf6",
  showConversion = true,
  height = 176,
  className,
}: FunnelChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const maxVal = Math.max(1, data[0]?.value ?? 1);
  const width = 440;
  const padY = 8;
  const innerH = height - padY * 2;
  const colW = data.length ? width / data.length : width;

  const activeStage = hoveredIdx !== null ? data[hoveredIdx] : data[data.length - 1];
  const overallConversion =
    data.length >= 2 && data[0].value > 0
      ? Math.round((data[data.length - 1].value / data[0].value) * 100)
      : 100;

  return (
    <div
      className={cn(
        "w-full rounded-radius-lg border border-border bg-surface p-4 shadow-sm select-none",
        className,
      )}
    >
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <div>
          <div className="text-sm font-medium text-fg">{title}</div>
          <div className="text-xs text-fg-subtle">
            {activeStage ? activeStage.label : "Overall"} ·{" "}
            <span className="tabular-nums font-medium text-fg">
              {activeStage && data[0]?.value
                ? `${Math.round((activeStage.value / data[0].value) * 100)}%`
                : `${overallConversion}%`}
            </span>
          </div>
        </div>
        <div className="text-lg font-semibold tabular-nums text-fg">
          <Counter value={activeStage?.value ?? 0} duration={0.35} />
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {data.map((stage, idx) => {
          const nextStage = data[idx + 1] ?? stage;
          const h1 = Math.max(14, (stage.value / maxVal) * innerH);
          const h2 = Math.max(14, (nextStage.value / maxVal) * innerH);
          const x0 = idx * colW;
          const x1 = (idx + 1) * colW - 4;
          const cy = height / 2;
          const y0Top = cy - h1 / 2;
          const y0Bot = cy + h1 / 2;
          const y1Top = cy - h2 / 2;
          const y1Bot = cy + h2 / 2;
          const cx = (x0 + x1) / 2;

          const path = `M ${x0} ${y0Top} C ${cx} ${y0Top}, ${cx} ${y1Top}, ${x1} ${y1Top} L ${x1} ${y1Bot} C ${cx} ${y1Bot}, ${cx} ${y0Bot}, ${x0} ${y0Bot} Z`;
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
          const fill = stage.color ?? accentColor;
          const baseOpacity = 1 - idx * 0.14;

          return (
            <g
              key={`${stage.label}-${idx}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              className="cursor-pointer"
              style={{
                opacity: isDimmed ? 0.35 : 1,
                transition: reduced ? "none" : "opacity 180ms ease",
              }}
            >
              <path
                d={path}
                fill={fill}
                fillOpacity={isHovered ? Math.min(1, baseOpacity + 0.15) : baseOpacity}
                style={{
                  transformOrigin: `${cx}px ${cy}px`,
                  transform: isHovered ? "scaleY(1.04)" : "scaleY(1)",
                  transition: reduced
                    ? "none"
                    : "transform 280ms cubic-bezier(0.34, 1.38, 0.64, 1), fill-opacity 180ms ease",
                }}
              />
              {showConversion && (
                <text
                  x={cx}
                  y={height - 2}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--color-fg-muted)"
                  className="font-mono"
                >
                  {stage.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default FunnelChart;
