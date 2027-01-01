"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface SearchProps {
  /** Controlled search query value. */
  value?: string;
  /** Initial search query for uncontrolled usage. */
  defaultValue?: string;
  /** Called when the search query changes. */
  onValueChange?: (value: string) => void;
  /** Alias for `onValueChange` receiving the string value. */
  onChange?: (value: string) => void;
  /** Placeholder text shown when expanded. */
  placeholder?: string;
  /** Accessible label for the search button and input. */
  ariaLabel?: string;
  /** How far the closed circle leans toward the cursor (0..100). */
  give?: number;
  /** How snappy the width spring settles (0..100). */
  spring?: number;
  /** Expanded field width in px (defaults to responsive 240px / 220px). */
  width?: number;
  /** Field corner radius in px (0..24). */
  corner?: number;
  /** Whether the field starts open. */
  defaultOpen?: boolean;
  /** Avoid raising the software keyboard on touch devices when used purely as a showcase. */
  suppressTouchKeyboard?: boolean;
  className?: string;
}

export type SeekProps = SearchProps;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const springOf = (tune: number) => ({
  k: 0.08 + (tune / 100) * 0.16,
  d: 0.62 + (tune / 100) * 0.2,
});

function useSpring(target: number, tune = 50, instant = false) {
  const [at, setAt] = useState(target);
  const cur = useRef(target);
  const vel = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    if (instant) {
      cur.current = target;
      vel.current = 0;
      setAt(target);
      return;
    }
    const { k, d } = springOf(tune);
    let prev = 0;
    const tick = (t: number) => {
      const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
      prev = t;
      vel.current += (target - cur.current) * k * dt;
      vel.current *= Math.pow(d, dt);
      cur.current += vel.current * dt;
      if (Math.abs(target - cur.current) < 0.02 && Math.abs(vel.current) < 0.02) {
        cur.current = target;
        vel.current = 0;
        setAt(target);
        raf.current = 0;
        return;
      }
      setAt(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [target, tune, instant]);

  return at;
}

const stillness = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const SHUT = 48;
const LENS = 20;
const INSET = (SHUT - LENS) / 2;
const CORNER = 24;
const WIDE = 260;
const SNUG = 220;

export function Search({
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  onChange,
  placeholder = "Search",
  ariaLabel = "Search",
  give = 50,
  spring = 20,
  width,
  corner = CORNER,
  defaultOpen = false,
  suppressTouchKeyboard = false,
  className,
}: SearchProps) {
  const [snug, setSnug] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 760px)").matches,
  );
  const [touch, setTouch] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches,
  );

  useEffect(() => {
    const room = window.matchMedia("(max-width: 760px)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const read = () => {
      setSnug(room.matches);
      setTouch(coarse.matches);
    };
    room.addEventListener("change", read);
    coarse.addEventListener("change", read);
    return () => {
      room.removeEventListener("change", read);
      coarse.removeEventListener("change", read);
    };
  }, []);

  const span = width ?? (snug ? SNUG : WIDE);

  const frame = useRef<HTMLDivElement | null>(null);
  const field = useRef<HTMLInputElement | null>(null);
  const beat = useRef(0);
  const rest = useRef(0);

  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = isControlled ? controlledValue : internalValue;

  const [open, setOpen] = useState(defaultOpen || Boolean(value));
  const [press, setPress] = useState(false);
  const [busy, setBusy] = useState(false);
  const [lean, setLean] = useState({ x: 0, y: 0 });
  const still = stillness();

  useEffect(() => {
    if (value && !open) setOpen(true);
  }, [value, open]);

  useEffect(
    () => () => {
      window.clearTimeout(beat.current);
      window.clearTimeout(rest.current);
    },
    [],
  );

  const target = open ? Math.max(SHUT, span) : SHUT;
  const w = useSpring(target, clamp(spring, 0, 100), still);
  const p = clamp((w - SHUT) / Math.max(1, Math.max(SHUT, span) - SHUT), 0, 1);

  useEffect(() => {
    const el = frame.current;
    if (!el || open || still) {
      setLean({ x: 0, y: 0 });
      return;
    }
    let raf = 0;
    let at = { x: 0, y: 0 };
    const publish = () => {
      raf = 0;
      setLean(at);
    };
    const read = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const k = b.width / (el.offsetWidth || b.width) || 1;
      const dx = (e.clientX - (b.left + b.width / 2)) / k;
      const dy = (e.clientY - (b.top + b.height / 2)) / k;
      const d = Math.hypot(dx, dy);
      const R = 110;
      if (d > R) {
        if (at.x || at.y) {
          at = { x: 0, y: 0 };
          if (!raf) raf = requestAnimationFrame(publish);
        }
        return;
      }
      const pull = (1 - d / R) ** 1.4 * (2 + (give / 100) * 5);
      at = { x: (dx / (d || 1)) * pull, y: (dy / (d || 1)) * pull };
      if (!raf) raf = requestAnimationFrame(publish);
    };
    const gone = () => {
      at = { x: 0, y: 0 };
      if (!raf) raf = requestAnimationFrame(publish);
    };
    document.addEventListener("pointermove", read, { passive: true });
    document.addEventListener("pointerleave", gone);
    return () => {
      document.removeEventListener("pointermove", read);
      document.removeEventListener("pointerleave", gone);
      cancelAnimationFrame(raf);
    };
  }, [open, give, still]);

  const setQuery = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
    onChange?.(next);
  };

  const start = () => {
    if (open) return;
    setPress(true);
    window.clearTimeout(beat.current);
    beat.current = window.setTimeout(
      () => {
        setPress(false);
        setOpen(true);
        field.current?.focus();
      },
      still ? 0 : 90,
    );
  };

  const away = () => {
    if (value.trim()) return;
    setOpen(false);
  };

  const tapped = () => {
    setBusy(true);
    window.clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setBusy(false), 340);
  };

  const radius = clamp(corner, 0, CORNER);
  const say = clamp((p - 0.55) / 0.45, 0, 1);

  return (
    <div
      ref={frame}
      data-open={open}
      data-press={press}
      data-busy={busy}
      className={cn(
        "relative inline-flex items-center justify-center select-none",
        className,
      )}
      style={{
        height: SHUT,
        minWidth: SHUT,
      }}
    >
      <div
        className={cn(
          "relative flex items-center overflow-hidden bg-surface text-fg shadow-sm transition-transform duration-100 ease-out",
        )}
        style={{
          width: `${w.toFixed(2)}px`,
          height: `${SHUT}px`,
          borderRadius: `${radius}px`,
          transform: `translate3d(${lean.x.toFixed(2)}px, ${lean.y.toFixed(2)}px, 0) scale(${press ? 0.92 : 1})`,
        }}
      >
        <svg
          viewBox="0 0 18 18"
          aria-hidden="true"
          className="pointer-events-none shrink-0 fill-none stroke-current transition-[stroke-width,transform] duration-150 ease-out"
          style={{
            position: "absolute",
            left: `${INSET}px`,
            width: `${LENS}px`,
            height: `${LENS}px`,
            strokeWidth: busy ? 2.35 : 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            transform: busy ? "scale(1.06)" : "scale(1)",
          }}
        >
          <circle cx="7.6" cy="7.6" r="5.4" />
          <path d="M11.6 11.6 L15.4 15.4" />
        </svg>

        <input
          ref={field}
          type="text"
          value={value}
          placeholder={placeholder}
          aria-label={ariaLabel}
          inputMode={suppressTouchKeyboard && touch ? "none" : undefined}
          tabIndex={open ? 0 : -1}
          onChange={(e) => {
            setQuery(e.target.value);
            tapped();
          }}
          onBlur={away}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            e.preventDefault();
            setQuery("");
            setOpen(false);
            field.current?.blur();
          }}
          className="h-full w-full bg-transparent pr-4 text-sm text-fg placeholder:text-fg-muted outline-none"
          style={{
            paddingLeft: `${INSET + LENS + 10}px`,
            opacity: say,
            pointerEvents: open ? "auto" : "none",
          }}
        />

        {!open && (
          <button
            type="button"
            aria-label={ariaLabel}
            onClick={start}
            className="absolute inset-0 cursor-pointer rounded-[inherit] bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        )}
      </div>
    </div>
  );
}

export const Seek = Search;
export default Search;
