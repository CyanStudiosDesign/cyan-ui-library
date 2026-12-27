"use client";

import React, { useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface RevenuePoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface RevenueChartProps {
  title?: string;
  subtitle?: string;
  delta?: string;
  positive?: boolean;
  prefix?: string;
  data: RevenuePoint[];
  variant?: "equalizer" | "pill" | "segmented" | "stacked";
  accentColor?: string;
  height?: number;
  className?: string;
}

export function RevenueChart({
  title = "Income",
  subtitle = "Compared to $21,340 last month",
  delta = "↑2.5%",
  positive = true,
  prefix = "$",
  data,
  variant = "equalizer",
  accentColor = "#22c55e",
  height = 156,
  className,
}: RevenueChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const reduced = useReducedMotion();

  const maxVal = Math.max(1, ...data.map((d) => d.value));
  const totalVal = data.reduce((sum, d) => sum + d.value, 0);
  const activePoint = hoverIdx !== null ? data[hoverIdx] : null;
  const displayValue = activePoint ? activePoint.value : totalVal;

  return (
    <div
      className={cn(
        "w-full rounded-radius-lg border border-border bg-surface p-4 shadow-sm select-none",
        className,
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-medium text-fg-muted">{title}</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight tabular-nums text-fg">
              <Counter value={displayValue} prefix={prefix} duration={0.4} />
            </span>
            {delta && (
              <span
                className={cn(
                  "text-xs font-medium tabular-nums",
                  positive ? "text-emerald-400" : "text-rose-400",
                )}
              >
                {delta}
              </span>
            )}
          </div>
          <span className="text-[11px] text-fg-subtle">
            {activePoint ? `${activePoint.label} · Revenue` : subtitle}
          </span>
        </div>
      </div>

      {variant === "stacked" ? (
        <div
          className="flex items-end justify-between gap-2 pt-2"
          style={{ height }}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {data.map((item, idx) => {
            const ratio = item.value / maxVal;
            const isHovered = hoverIdx === idx;
            const isDimmed = hoverIdx !== null && !isHovered;
            const grayH = Math.max(8, Math.round((1 - ratio) * 46 + 8));
            const greenH = Math.max(12, Math.round(ratio * 50));
            const segments = [
              { color: "#4ade80", flex: greenH, glow: true },
              { color: "#06b6d4", flex: 12 },
              { color: "#7c3aed", flex: 14 },
              { color: "#d946ef", flex: 14 },
              { color: "#f43f5e", flex: 16 },
              { color: "#3f434a", flex: grayH },
            ];

            return (
              <button
                key={`${item.label}-${idx}`}
                type="button"
                onMouseEnter={() => setHoverIdx(idx)}
                className="flex h-full flex-1 flex-col items-center justify-end gap-1.5 focus:outline-none cursor-pointer"
                style={{
                  opacity: isDimmed ? 0.4 : 1,
                  transition: reduced ? "none" : "opacity 180ms ease",
                }}
              >
                <div
                  className="flex w-2.5 sm:w-3 flex-1 flex-col gap-[3px]"
                  style={{
                    transform: isHovered ? "scaleY(1.04)" : "scaleY(1)",
                    transformOrigin: "bottom",
                    transition: reduced
                      ? "none"
                      : "transform 280ms cubic-bezier(0.34, 1.38, 0.64, 1)",
                  }}
                >
                  {segments.map((seg, sIdx) => (
                    <div
                      key={sIdx}
                      className="w-full rounded-full"
                      style={{
                        flexGrow: seg.flex,
                        backgroundColor: seg.color,
                        boxShadow: seg.glow
                          ? `0 0 ${isHovered ? 14 : 8}px ${seg.color}88`
                          : "none",
                      }}
                    />
                  ))}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-mono transition-colors",
                    isHovered ? "text-fg font-semibold" : "text-fg-subtle",
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : variant === "segmented" ? (
        <div className="flex flex-col gap-2">
          {data.slice(0, 7).map((item, idx) => {
            const segments = 6;
            const activeSegs = Math.max(1, Math.round((item.value / maxVal) * segments));
            const isHovered = hoverIdx === idx;
            const isDimmed = hoverIdx !== null && hoverIdx !== idx;

            return (
              <div
                key={`${item.label}-${idx}`}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                className="flex items-center gap-2.5 cursor-pointer"
                style={{
                  opacity: isDimmed ? 0.4 : 1,
                  transition: reduced ? "none" : "opacity 180ms ease",
                }}
              >
                <span className="w-7 text-[10px] font-mono text-fg-subtle shrink-0">
                  {item.label}
                </span>
                <div className="grid flex-1 grid-cols-6 gap-1.5">
                  {Array.from({ length: segments }).map((_, sIdx) => {
                    const filled = sIdx < activeSegs;
                    return (
                      <div
                        key={sIdx}
                        className="h-2.5 rounded-full"
                        style={{
                          backgroundColor: filled ? accentColor : "var(--color-border)",
                          opacity: filled ? (isHovered ? 1 : 0.88) : 0.45,
                          boxShadow:
                            filled && isHovered ? `0 0 10px ${accentColor}66` : "none",
                          transform: isHovered && filled ? "scaleY(1.15)" : "scaleY(1)",
                          transition: reduced
                            ? "none"
                            : "transform 240ms cubic-bezier(0.34, 1.38, 0.64, 1), opacity 180ms ease, box-shadow 180ms ease",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div
          className="flex items-end justify-between gap-1.5 pt-2"
          style={{ height }}
          onMouseLeave={() => setHoverIdx(null)}
        >
          {data.map((item, idx) => {
            const pct = Math.max(10, Math.round((item.value / maxVal) * 100));
            const isHovered = hoverIdx === idx;
            const isDimmed = hoverIdx !== null && hoverIdx !== idx;

            return (
              <button
                key={`${item.label}-${idx}`}
                type="button"
                onMouseEnter={() => setHoverIdx(idx)}
                className="flex h-full flex-1 flex-col items-center justify-end gap-1.5 focus:outline-none cursor-pointer"
                style={{
                  opacity: isDimmed ? 0.4 : 1,
                  transition: reduced ? "none" : "opacity 180ms ease",
                }}
              >
                <div className="relative flex w-full flex-1 items-end justify-center">
                  {variant === "pill" ? (
                    <div
                      className="w-2.5 sm:w-3 rounded-full"
                      style={{
                        height: `${pct}%`,
                        background: `linear-gradient(180deg, ${accentColor} 0%, ${accentColor}33 100%)`,
                        boxShadow: isHovered
                          ? `0 0 14px ${accentColor}88`
                          : `0 0 6px ${accentColor}33`,
                        transform: isHovered ? "scaleY(1.06)" : "scaleY(1)",
                        transformOrigin: "bottom",
                        transition: reduced
                          ? "none"
                          : "transform 300ms cubic-bezier(0.34, 1.38, 0.64, 1), box-shadow 180ms ease",
                      }}
                    />
                  ) : (
                    <div
                      className="w-full max-w-[14px] rounded-t-sm"
                      style={{
                        height: `${pct}%`,
                        background: `linear-gradient(180deg, ${accentColor} 0%, ${accentColor}18 100%)`,
                        borderTop: `2px solid ${accentColor}`,
                        boxShadow: isHovered ? `0 0 12px ${accentColor}66` : "none",
                        transform: isHovered ? "scaleY(1.05)" : "scaleY(1)",
                        transformOrigin: "bottom",
                        transition: reduced
                          ? "none"
                          : "transform 280ms cubic-bezier(0.34, 1.38, 0.64, 1), box-shadow 180ms ease",
                      }}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-mono transition-colors",
                    isHovered ? "text-fg font-semibold" : "text-fg-subtle",
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default RevenueChart;
