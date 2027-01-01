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

interface NumberToken {
  key: string;
  kind: "digit" | "symbol";
  value: string;
}

interface RenderedToken {
  uid: string;
  token: NumberToken;
  status: "enter" | "present" | "exit";
  dir: number;
}

function buildTokens(
  safeValue: number,
  locales: Intl.LocalesArgument | undefined,
  format: Intl.NumberFormatOptions | undefined,
  prefix: string,
  suffix: string,
): NumberToken[] {
  const nf = new Intl.NumberFormat(locales, format);
  const parts = nf.formatToParts(safeValue);
  const totalIntDigits = parts
    .filter((p) => p.type === "integer")
    .reduce((sum, p) => sum + [...p.value].filter((c) => c >= "0" && c <= "9").length, 0);
  const totalGroups = parts.filter((p) => p.type === "group").length;
  let seenIntDigits = 0;
  let seenGroups = 0;
  let fracIndex = 0;
  const typeCounts: Record<string, number> = {};
  const tokens: NumberToken[] = [];

  if (prefix) {
    tokens.push({ key: `prefix:${prefix}`, kind: "symbol", value: prefix });
  }

  for (const part of parts) {
    if (part.type === "integer") {
      const chars = [...part.value];
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (ch >= "0" && ch <= "9") {
          const place = totalIntDigits - 1 - seenIntDigits++;
          tokens.push({ key: `int:${place}`, kind: "digit", value: ch });
        } else {
          tokens.push({
            key: `int-lit:${totalIntDigits - seenIntDigits}:${i}:${ch}`,
            kind: "symbol",
            value: ch,
          });
        }
      }
      continue;
    }

    if (part.type === "fraction") {
      for (const ch of part.value) {
        if (ch >= "0" && ch <= "9") {
          tokens.push({ key: `frac:${fracIndex++}`, kind: "digit", value: ch });
        } else {
          tokens.push({
            key: `frac-lit:${fracIndex++}:${ch}`,
            kind: "symbol",
            value: ch,
          });
        }
      }
      continue;
    }

    if (part.type === "group") {
      const rightPlace = totalGroups - 1 - seenGroups++;
      tokens.push({
        key: `group:${rightPlace}:${part.value}`,
        kind: "symbol",
        value: part.value,
      });
      continue;
    }

    if (part.type === "decimal") {
      tokens.push({ key: `decimal:${part.value}`, kind: "symbol", value: part.value });
      continue;
    }

    if (part.type === "minusSign" || part.type === "plusSign") {
      tokens.push({ key: `sign:${part.value}`, kind: "symbol", value: part.value });
      continue;
    }

    if (
      part.type === "currency" ||
      part.type === "compact" ||
      part.type === "percentSign" ||
      part.type === "unit"
    ) {
      tokens.push({
        key: `${part.type}:${part.value}`,
        kind: "symbol",
        value: part.value,
      });
      continue;
    }

    const idx = typeCounts[part.type] ?? 0;
    typeCounts[part.type] = idx + 1;
    tokens.push({
      key: `${part.type}:${idx}:${part.value}`,
      kind: "symbol",
      value: part.value,
    });
  }

  if (suffix) {
    tokens.push({ key: `suffix:${suffix}`, kind: "symbol", value: suffix });
  }

  return tokens;
}

function reconcileTokens(
  prevEntries: RenderedToken[],
  nextTokens: NumberToken[],
  gen: number,
  dir: number,
): RenderedToken[] {
  const prevActive = prevEntries.filter((e) => e.status !== "exit");
  const nextKeys = new Set(nextTokens.map((t) => t.key));
  const prevByKey = new Map(prevActive.map((e) => [e.token.key, e]));

  // Preserve relative exit slots interleaved right before their subsequent matching key.
  const merged: RenderedToken[] = [];
  let prevIdx = 0;

  for (const nextToken of nextTokens) {
    while (prevIdx < prevActive.length) {
      const old = prevActive[prevIdx];
      if (old.token.key === nextToken.key) {
        prevIdx++;
        break;
      }
      if (!nextKeys.has(old.token.key)) {
        merged.push({ ...old, status: "exit", dir });
        prevIdx++;
      } else {
        break;
      }
    }

    const existing = prevByKey.get(nextToken.key);
    if (existing) {
      merged.push({
        uid: existing.uid,
        token: nextToken,
        status: "present",
        dir,
      });
    } else {
      merged.push({
        uid: `${gen}:${nextToken.key}`,
        token: nextToken,
        status: "enter",
        dir,
      });
    }
  }

  while (prevIdx < prevActive.length) {
    const old = prevActive[prevIdx++];
    if (!nextKeys.has(old.token.key)) {
      merged.push({ ...old, status: "exit", dir });
    }
  }

  return merged;
}

/**
 * Animated, locale-aware number display with independently rolling digit reels
 * and smooth enter/exit transitions for signs (`+`, `-`), currency (`$`), compact suffixes (`k`, `M`),
 * percentages (`%`), separators, prefixes, and suffixes.
 */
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
  opacityTiming = "280ms cubic-bezier(.2,.75,.2,1)",
  isolate = false,
  willChange = false,
  className,
  style,
  onAnimationsStart,
  onAnimationsFinish,
}: FluidNumberProps) {
  const safeValue = Number.isFinite(value) ? value : 0;

  const [motionAllowed, setMotionAllowed] = useState(!respectMotionPreference);
  const [history, setHistory] = useState({ prev: safeValue, curr: safeValue });
  if (history.curr !== safeValue) {
    setHistory({ prev: history.curr, curr: safeValue });
  }
  const previous = history.prev;
  const direction =
    typeof trend === "function"
      ? trend(previous, safeValue)
      : (trend ?? Math.sign(safeValue - previous));

  const nextTokens = useMemo(
    () => buildTokens(safeValue, locales, format, prefix, suffix),
    [safeValue, locales, format, prefix, suffix],
  );
  const signature = useMemo(
    () => nextTokens.map((t) => `${t.key}=${t.value}`).join("|"),
    [nextTokens],
  );

  const [tokenState, setTokenState] = useState<{
    signature: string;
    gen: number;
    entries: RenderedToken[];
  }>(() => ({
    signature,
    gen: 0,
    entries: nextTokens.map((token) => ({
      uid: `0:${token.key}`,
      token,
      status: "present",
      dir: 0,
    })),
  }));

  if (tokenState.signature !== signature) {
    const nextGen = tokenState.gen + 1;
    const entries =
      animated && motionAllowed
        ? reconcileTokens(tokenState.entries, nextTokens, nextGen, direction)
        : nextTokens.map((token) => ({
            uid: `${nextGen}:${token.key}`,
            token,
            status: "present" as const,
            dir: direction,
          }));
    setTokenState({
      signature,
      gen: nextGen,
      entries,
    });
  }

  const lastAnimatedSignature = useRef(signature);
  const finishTimer = useRef<number | undefined>(undefined);
  const settleTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!respectMotionPreference) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [respectMotionPreference]);

  useEffect(() => {
    if (lastAnimatedSignature.current === signature) return;
    lastAnimatedSignature.current = signature;
    if (!animated || !motionAllowed) return;
    onAnimationsStart?.();
    const spinMs = parseDuration(spinTiming ?? transformTiming);
    finishTimer.current = window.setTimeout(() => {
      onAnimationsFinish?.();
    }, spinMs);
    return () => window.clearTimeout(finishTimer.current);
  }, [
    signature,
    animated,
    motionAllowed,
    onAnimationsStart,
    onAnimationsFinish,
    spinTiming,
    transformTiming,
  ]);

  const hasTransientTokens = tokenState.entries.some(
    (entry) => entry.status === "enter" || entry.status === "exit",
  );

  useEffect(() => {
    if (!hasTransientTokens) return;
    const waitMs = Math.max(parseDuration(opacityTiming), 180) + 20;
    settleTimer.current = window.setTimeout(() => {
      setTokenState((prev) => ({
        ...prev,
        entries: prev.entries
          .filter((entry) => entry.status !== "exit")
          .map((entry) =>
            entry.status === "enter"
              ? { ...entry, status: "present" as const }
              : entry,
          ),
      }));
    }, waitMs);
    return () => window.clearTimeout(settleTimer.current);
  }, [hasTransientTokens, tokenState.gen, opacityTiming]);

  const spinDuration =
    animated && motionAllowed
      ? toCssDuration(spinTiming ?? transformTiming)
      : "0ms";
  const symbolDuration =
    animated && motionAllowed ? toCssDuration(opacityTiming) : "0ms";
  const ariaValue = useMemo(() => {
    const formatted = new Intl.NumberFormat(locales, format).format(safeValue);
    return `${prefix}${formatted}${suffix}`;
  }, [locales, format, safeValue, prefix, suffix]);

  return (
    <span
      className={cn("fluid-number tabular-nums", className)}
      style={
        {
          "--fluid-number-duration": spinDuration,
          "--fluid-number-opacity-duration": symbolDuration,
          ...style,
        } as CSSProperties
      }
      aria-label={ariaValue}
      data-isolate={isolate || undefined}
      data-direction={direction > 0 ? "up" : direction < 0 ? "down" : "neutral"}
    >
      <span aria-hidden="true" className="inline-flex items-baseline">
        {tokenState.entries.map(({ uid, token, status, dir }) => {
          const isExiting = status === "exit";
          const isEntering = status === "enter";

          if (token.kind === "digit") {
            return (
              <span
                key={uid}
                className={cn(
                  "fluid-number-slot",
                  isEntering && "fluid-number-slot-enter",
                  isExiting && "fluid-number-slot-exit",
                )}
                data-dir={dir >= 0 ? "up" : "down"}
                aria-hidden={isExiting || undefined}
              >
                <span className="fluid-number-slot-inner">
                  <span
                    className="fluid-number-digit"
                    data-will-change={willChange || undefined}
                  >
                    <span
                      className="fluid-number-reel"
                      style={{ transform: `translateY(-${Number(token.value)}em)` }}
                    >
                      {Array.from({ length: 10 }, (_, digit) => (
                        <span key={digit}>{digit}</span>
                      ))}
                    </span>
                  </span>
                </span>
              </span>
            );
          }

          return (
            <span
              key={uid}
              className={cn(
                "fluid-number-slot fluid-number-static",
                isEntering && "fluid-number-slot-enter",
                isExiting && "fluid-number-slot-exit",
              )}
              data-dir={dir >= 0 ? "up" : "down"}
              aria-hidden={isExiting || undefined}
            >
              <span className="fluid-number-slot-inner">{token.value}</span>
            </span>
          );
        })}
      </span>
      <style>{`
        .fluid-number-digit{display:inline-block;height:1em;overflow:hidden;vertical-align:bottom;line-height:1}
        .fluid-number-reel{display:flex;flex-direction:column;transition:transform var(--fluid-number-duration);line-height:1}
        .fluid-number-reel>span{height:1em;flex:none}
        .fluid-number[data-direction="neutral"] .fluid-number-reel{transition-timing-function:cubic-bezier(.2,.75,.2,1)}
        .fluid-number-slot{display:inline-grid;grid-template-columns:1fr;align-items:baseline;vertical-align:bottom}
        .fluid-number-slot-inner{min-width:0;overflow:hidden;white-space:pre;display:inline-block}
        .fluid-number-slot-enter{animation:fluid-number-enter var(--fluid-number-opacity-duration) both}
        .fluid-number-slot-exit{pointer-events:none;animation:fluid-number-exit var(--fluid-number-opacity-duration) both}
        @keyframes fluid-number-enter{
          0%{grid-template-columns:0fr;opacity:0;transform:translateY(0.28em) scale(0.86);filter:blur(2px)}
          100%{grid-template-columns:1fr;opacity:1;transform:translateY(0) scale(1);filter:blur(0)}
        }
        @keyframes fluid-number-exit{
          0%{grid-template-columns:1fr;opacity:1;transform:translateY(0) scale(1);filter:blur(0)}
          100%{grid-template-columns:0fr;opacity:0;transform:translateY(-0.28em) scale(0.86);filter:blur(2px)}
        }
        .fluid-number[data-isolate]{contain:layout}
        @media(prefers-reduced-motion:reduce){
          .fluid-number-reel,.fluid-number-slot{transition:none!important;animation:none!important}
        }
      `}</style>
    </span>
  );
}

function toCssDuration(value: number | string) {
  return typeof value === "number" ? `${value}ms` : value;
}

function parseDuration(value: number | string) {
  if (typeof value === "number") return value;
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n * (value.includes("ms") ? 1 : 1000) : 560;
}

export default FluidNumber;
