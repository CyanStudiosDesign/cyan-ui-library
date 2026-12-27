"use client";

import React, { useState } from "react";
import { Counter } from "@/components/animate/counter";
import { cn } from "@/lib/cn";

export interface IosBarChartItem {
  label: string;
  value: number;
  secondary?: number;
}

export interface IosBarChartProps {
  data: IosBarChartItem[];
  unit?: string;
  accentColor?: string;
  secondaryColor?: string;
  barRadius?: number;
  showAverage?: boolean;
  variant?: "single" | "grouped";
  orientation?: "vertical" | "horizontal";
  height?: number;
  className?: string;
}

export function IosBarChart({
  data,
  unit = "m",
  accentColor = "#0ea5e9",
  secondaryColor = "#a855f7",
  barRadius = 24,
  showAverage = true,
  variant = "single",
  orientation = "vertical",
  height = 180,
  className,
}: IosBarChartProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const isGrouped = variant === "grouped";
  const allVals = data.flatMap((d) =>
    isGrouped && d.secondary !== undefined ? [d.value, d.secondary] : [d.value],
  );
  const maxVal = Math.max(1, ...allVals);
  const avgVal = data.length
    ? Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length)
    : 0;
  const avgPct = (avgVal / maxVal) * 100;

  const activeItem = activeIdx !== null ? data[activeIdx] : null;
  const displayVal = activeItem ? activeItem.value : avgVal;

  return (
    <div className={cn("w-full max-w-md mx-auto flex flex-col gap-3 select-none", className)}>
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-xs font-medium text-fg-muted transition-opacity duration-200">
            {activeItem ? activeItem.label : "Daily Average"}
          </span>
          <div className="flex items-baseline gap-1.5">
            <div className="flex items-baseline gap-0.5 text-2xl font-bold tabular-nums text-fg">
              <Counter value={displayVal} duration={0.35} />
              <span className="text-sm font-medium text-fg-muted">{unit}</span>
            </div>
            {isGrouped && activeItem?.secondary !== undefined && (
              <span className="text-xs font-medium tabular-nums text-fg-subtle">
                / {activeItem.secondary}
                {unit}
              </span>
            )}
          </div>
        </div>
        <span
          className={cn(
            "text-[11px] font-medium text-fg-subtle transition-opacity duration-200",
            showAverage ? "opacity-100" : "opacity-0",
          )}
        >
          avg {avgVal}
          {unit}
        </span>
      </div>

      {orientation === "horizontal" ? (
        <div
          className="flex flex-col gap-2.5 pt-1"
          onMouseLeave={() => setActiveIdx(null)}
        >
          {data.map((item, idx) => {
            const pct = Math.max(6, (item.value / maxVal) * 100);
            const secPct =
              isGrouped && item.secondary !== undefined
                ? Math.max(6, (item.secondary / maxVal) * 100)
                : null;
            const isActive = activeIdx === idx;
            const isDimmed = activeIdx !== null && !isActive;

            return (
              <button
                key={`${item.label}-${idx}`}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(isActive ? null : idx)}
                className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
                style={{
                  opacity: isDimmed ? 0.38 : 1,
                  transition: "opacity 180ms ease",
                }}
              >
                <span className="w-7 shrink-0 text-[11px] font-medium text-fg-subtle">
                  {item.label}
                </span>
                <div className="flex flex-1 flex-col gap-1">
                  <div
                    className="h-3 w-full overflow-hidden bg-subtle/40 p-0.5"
                    style={{ borderRadius: barRadius }}
                  >
                    <div
                      className="h-full transition-all duration-[420ms] ease-[cubic-bezier(0.34,1.38,0.64,1)]"
                      style={{
                        width: `${pct}%`,
                        borderRadius: barRadius,
                        backgroundColor: accentColor,
                        transform: isActive ? "scaleX(1.02)" : "scaleX(1)",
                        transformOrigin: "left",
                      }}
                    />
                  </div>
                  {secPct !== null && (
                    <div
                      className="h-2.5 w-full overflow-hidden bg-subtle/30 p-0.5"
                      style={{ borderRadius: barRadius }}
                    >
                      <div
                        className="h-full transition-all duration-[420ms] ease-[cubic-bezier(0.34,1.38,0.64,1)]"
                        style={{
                          width: `${secPct}%`,
                          borderRadius: barRadius,
                          backgroundColor: secondaryColor,
                        }}
                      />
                    </div>
                  )}
                </div>
                <span className="w-10 shrink-0 text-right text-[11px] font-medium tabular-nums text-fg-muted">
                  {item.value}
                  {unit}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div
          className="relative flex items-end gap-2.5 pt-4"
          style={{ height }}
          onMouseLeave={() => setActiveIdx(null)}
        >
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 border-t border-dashed border-fg-subtle/50 transition-opacity duration-200",
              showAverage ? "opacity-100" : "opacity-0",
            )}
            style={{ bottom: `calc(${avgPct}% * 0.85 + 22px)` }}
          />

          {data.map((item, idx) => {
            const pct = Math.max(6, (item.value / maxVal) * 100);
            const secPct =
              isGrouped && item.secondary !== undefined
                ? Math.max(6, (item.secondary / maxVal) * 100)
                : null;
            const isActive = activeIdx === idx;
            const isDimmed = activeIdx !== null && !isActive;

            return (
              <button
                key={`${item.label}-${idx}`}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(isActive ? null : idx)}
                className="group flex flex-1 flex-col items-center gap-2 h-full justify-end focus:outline-none cursor-pointer"
              >
                <div
                  className={cn(
                    "relative flex w-full flex-1 items-end justify-center gap-1 overflow-hidden",
                    !isGrouped && "bg-subtle/40 p-0.5",
                  )}
                  style={{ borderRadius: isGrouped ? 0 : barRadius }}
                >
                  <div
                    className={cn(
                      "transition-all duration-[420ms] ease-[cubic-bezier(0.34,1.38,0.64,1)]",
                      isGrouped ? "w-1/2" : "w-full",
                    )}
                    style={{
                      height: `${pct}%`,
                      borderRadius: barRadius,
                      backgroundColor: accentColor,
                      opacity: isDimmed ? 0.35 : 1,
                      transform: isActive ? "scaleY(1.04)" : "scaleY(1)",
                      transformOrigin: "bottom",
                    }}
                  />
                  {secPct !== null && (
                    <div
                      className="w-1/2 transition-all duration-[420ms] ease-[cubic-bezier(0.34,1.38,0.64,1)]"
                      style={{
                        height: `${secPct}%`,
                        borderRadius: barRadius,
                        backgroundColor: secondaryColor,
                        opacity: isDimmed ? 0.35 : 0.9,
                        transform: isActive ? "scaleY(1.04)" : "scaleY(1)",
                        transformOrigin: "bottom",
                      }}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    "text-[11px] font-medium transition-colors",
                    isActive ? "text-fg font-semibold" : "text-fg-subtle",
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

export default IosBarChart;
