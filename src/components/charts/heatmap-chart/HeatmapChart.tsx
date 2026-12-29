"use client";

import React, { useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";

export interface HeatmapChartProps {
  data: number[][];
  rowLabels?: string[];
  colLabels?: string[];
  accentColor?: string;
  cellRadius?: number;
  showLegend?: boolean;
  className?: string;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function HeatmapChart({
  data,
  rowLabels = ["", "Mon", "", "Wed", "", "Fri", ""],
  colLabels,
  accentColor = "#22c55e",
  cellRadius = 3,
  showLegend = true,
  className,
}: HeatmapChartProps) {
  const [hovered, setHovered] = useState<{ r: number; c: number; val: number } | null>(null);

  const flat = data.flat();
  const maxVal = Math.max(1, ...flat);
  const totalCount = flat.reduce((acc, n) => acc + n, 0);

  return (
    <div className={cn("w-full mx-auto flex flex-col gap-2.5 select-none", className)}>
      <div className="flex flex-col gap-0.5 text-xs text-fg-muted">
        <div className="flex items-center gap-1.5 font-medium text-fg">
          <span className="tabular-nums">
            <Counter value={totalCount} duration={0.4} />
          </span>
          <span className="text-fg-muted font-normal">
            contributions in the last year
          </span>
        </div>
        <div
          className={cn(
            "min-h-4 text-[11px] text-fg-subtle tabular-nums transition-opacity duration-200",
            hovered ? "opacity-100" : "opacity-0",
          )}
        >
          {hovered
            ? `${hovered.val} contributions · Day ${hovered.r + 1}, Week ${hovered.c + 1}`
            : "\u00A0"}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center pl-8 justify-between text-[10px] text-fg-subtle">
          {(colLabels ?? MONTHS).map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>

        {data.map((row, rIdx) => (
          <div key={rIdx} className="flex items-center gap-1.5">
            <span className="w-6 shrink-0 text-[10px] font-mono text-fg-subtle text-right">
              {rowLabels[rIdx] ?? ""}
            </span>
            <div
              className="grid flex-1 gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
            >
              {row.map((val, cIdx) => {
                const ratio = val / maxVal;
                const opacity = val === 0 ? 0.14 : 0.25 + ratio * 0.75;
                const isActive = hovered?.r === rIdx && hovered?.c === cIdx;

                return (
                  <div
                    key={cIdx}
                    onMouseEnter={() => setHovered({ r: rIdx, c: cIdx, val })}
                    onMouseLeave={() => setHovered(null)}
                    style={{
                      borderRadius: cellRadius,
                      backgroundColor: val === 0 ? "var(--color-border)" : accentColor,
                      opacity,
                    }}
                    className={cn(
                      "aspect-square w-full transition-transform duration-200 ease-[cubic-bezier(0.34,1.38,0.64,1)] cursor-pointer",
                      isActive && "scale-125 ring-1 ring-fg/70 z-10",
                    )}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {showLegend && (
        <div className="flex items-center justify-end gap-1 text-[10px] text-fg-subtle pt-1">
          <span>Less</span>
          {[0.15, 0.35, 0.6, 0.85, 1].map((op, i) => (
            <span
              key={i}
              className="h-2.5 w-2.5 rounded-[2px]"
              style={{
                backgroundColor: i === 0 ? "var(--color-border)" : accentColor,
                opacity: op,
              }}
            />
          ))}
          <span>More</span>
        </div>
      )}
    </div>
  );
}

export default HeatmapChart;
