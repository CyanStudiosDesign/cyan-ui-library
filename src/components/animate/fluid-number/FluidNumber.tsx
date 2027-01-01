"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";

export type FluidNumberProps = {
  value: number;
  locales?: Intl.LocalesArgument;
  format?: Intl.NumberFormatOptions;
  prefix?: string;
  suffix?: string;
  animated?: boolean;
  respectMotionPreference?: boolean;
  trend?: number | ((previous: number, next: number) => number);
  transformTiming?: number | string;
  spinTiming?: number | string;
  opacityTiming?: number | string;
  isolate?: boolean;
  willChange?: boolean;
  className?: string;
  style?: CSSProperties;
  onAnimationsStart?: () => void;
  onAnimationsFinish?: () => void;
};

type Part = { type: Intl.NumberFormatPartTypes; value: string; key: string };

/** Animated, locale-aware number display with independently rolling digit columns. */
export function FluidNumber({
  value,
  locales,
  format,
  prefix = "",
  suffix = "",
  animated = true,
  respectMotionPreference = true,
  trend,
  transformTiming = "560ms cubic-bezier(.2,.75,.2,1)",
  spinTiming,
  opacityTiming = "220ms ease-out",
  isolate = false,
  willChange = false,
  className,
  style,
  onAnimationsStart,
  onAnimationsFinish,
}: FluidNumberProps) {
  const [motionAllowed, setMotionAllowed] = useState(!respectMotionPreference);
  const [previous, setPrevious] = useState(value);
  const frame = useRef<number | undefined>(undefined);
  const id = useRef(0);

  useEffect(() => {
    if (!respectMotionPreference) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [respectMotionPreference]);

  useEffect(() => {
    if (previous === value) return;
    setPrevious(value);
    if (!animated || !motionAllowed) return;
    onAnimationsStart?.();
    const current = ++id.current;
    frame.current = window.setTimeout(() => {
      if (id.current === current) onAnimationsFinish?.();
    }, parseDuration(spinTiming ?? transformTiming));
    return () => window.clearTimeout(frame.current);
  }, [value, animated, motionAllowed, previous, onAnimationsStart, onAnimationsFinish, spinTiming, transformTiming]);

  const parts = useMemo(() => {
    const nf = new Intl.NumberFormat(locales, format);
    const safeValue = Number.isFinite(value) ? value : 0;
    const generated = nf.formatToParts(safeValue).map((part, index) => ({
      ...part,
      key: `${part.type}-${index}`,
    }));
    return [
      ...(prefix ? [{ type: "literal" as const, value: prefix, key: "custom-prefix" }] : []),
      ...generated,
      ...(suffix ? [{ type: "literal" as const, value: suffix, key: "custom-suffix" }] : []),
    ] as Part[];
  }, [value, locales, format, prefix, suffix]);

  const direction = typeof trend === "function" ? trend(previous, value) : trend ?? Math.sign(value - previous);
  const duration = animated && motionAllowed ? (spinTiming ?? transformTiming) : "0ms";

  return (
    <span
      className={cn("fluid-number tabular-nums", className)}
      style={{ "--fluid-number-duration": duration, "--fluid-number-opacity-duration": opacityTiming, ...style } as CSSProperties}
      aria-label={new Intl.NumberFormat(locales, format).format(value)}
      data-isolate={isolate || undefined}
      data-direction={direction > 0 ? "up" : direction < 0 ? "down" : "neutral"}
    >
      <span aria-hidden="true" className="inline-flex items-baseline">
        {parts.map((part) => {
          if (part.type !== "integer" && part.type !== "fraction") {
            return <span key={part.key} className="fluid-number-static">{part.value}</span>;
          }
          return [...part.value].map((char, index) => char >= "0" && char <= "9" ? (
            <span key={`${part.key}-${index}`} className="fluid-number-digit" data-will-change={willChange || undefined}>
              <span className="fluid-number-reel" style={{ transform: `translateY(-${Number(char)}em)` }}>{Array.from({ length: 10 }, (_, digit) => <span key={digit}>{digit}</span>)}</span>
            </span>
          ) : <span key={`${part.key}-${index}`} className="fluid-number-static">{char}</span>)}
        })}
      </span>
      <style>{`.fluid-number-digit{display:inline-block;height:1em;overflow:hidden;vertical-align:bottom;line-height:1}.fluid-number-reel{display:flex;flex-direction:column;transition:transform var(--fluid-number-duration);line-height:1}.fluid-number-reel>span{height:1em;flex:none}.fluid-number-static{transition:opacity var(--fluid-number-opacity-duration)}.fluid-number-digit[data-will-change]{will-change:transform}.fluid-number[data-isolate]{contain:layout}.fluid-number[data-direction="neutral"] .fluid-number-reel{transition-timing-function:cubic-bezier(.2,.75,.2,1)}@media(prefers-reduced-motion:reduce){.fluid-number-reel,.fluid-number-static{transition:none!important}}`}</style>
    </span>
  );
}

function parseDuration(value: number | string) {
  if (typeof value === "number") return value;
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n * (value.includes("ms") ? 1 : 1000) : 560;
}

export default FluidNumber;
