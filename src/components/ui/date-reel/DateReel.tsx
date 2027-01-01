"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export type DateReelMode = "datetime" | "date" | "time" | "month-year";
export type DateReelMonthFormat = "short" | "long" | "numeric";
export type DateReelHourFormat = "12" | "24";
export type DateReelDateOrder = "dmy" | "mdy";

export interface DateReelProps {
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  /** Called live as the wheel moves past each row before resting. */
  onScrub?: (date: Date) => void;
  mode?: DateReelMode;
  /** Alias for mode="month-year" */
  granularity?: "full" | "month-year";
  dateOrder?: DateReelDateOrder;
  monthFormat?: DateReelMonthFormat;
  hourFormat?: DateReelHourFormat;
  minYear?: number;
  maxYear?: number;
  variant?: "surface" | "glass";
  /** Plays a rate-limited tick when a row crosses center (off by default). */
  sound?: boolean;
  className?: string;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const POOL_SIZE = 11;
const HALF_POOL = 5;
const ROW_HEIGHT = 34;
const ANGLE_STEP = 20; // degrees per row
const CYLINDER_RADIUS =
  ROW_HEIGHT / 2 / Math.tan((ANGLE_STEP * Math.PI) / 360); // ~96px
const TAU_MS = 325;
const TICK_MIN_INTERVAL_MS = 32;

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function rubberBand(offset: number, limit = 2.6): number {
  const sign = offset < 0 ? -1 : 1;
  const abs = Math.abs(offset);
  return sign * ((abs * limit) / (abs + limit));
}

interface WheelItem {
  label: string;
  value: number;
}

interface DrumWheelProps {
  items: WheelItem[];
  selectedValue: number;
  loop: boolean;
  onCommit: (value: number) => void;
  onScrub?: (value: number) => void;
  sound: boolean;
  reduced: boolean;
  ariaLabel: string;
  widthClass?: string;
  align?: "left" | "center" | "right";
}

function DrumWheel({
  items,
  selectedValue,
  loop,
  onCommit,
  onScrub,
  sound,
  reduced,
  ariaLabel,
  widthClass = "flex-1",
  align = "center",
}: DrumWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);

  const itemsRef = useRef(items);
  itemsRef.current = items;
  const onCommitRef = useRef(onCommit);
  onCommitRef.current = onCommit;
  const onScrubRef = useRef(onScrub);
  onScrubRef.current = onScrub;
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const selectedIdx = useMemo(() => {
    const idx = items.findIndex((i) => i.value === selectedValue);
    return idx >= 0 ? idx : 0;
  }, [items, selectedValue]);

  const posRef = useRef<number>(selectedIdx);
  const rafRef = useRef<number | null>(null);
  const lastCenterRef = useRef<number>(selectedIdx);
  const lastTickTimeRef = useRef<number>(0);

  // Drag state
  const dragRef = useRef<{
    active: boolean;
    pointerId: number;
    startY: number;
    lastY: number;
    moved: boolean;
    samples: Array<{ t: number; pos: number }>;
  }>({
    active: false,
    pointerId: -1,
    startY: 0,
    lastY: 0,
    moved: false,
    samples: [],
  });

  // Type-ahead buffer
  const typeBufferRef = useRef<{ text: string; timer: number | null }>({
    text: "",
    timer: null,
  });

  // Accessibility live attributes synced only on rest/init
  const [a11yIndex, setA11yIndex] = useState(selectedIdx);

  const stopAnim = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const maybeTick = useCallback((nextPos: number) => {
    const rounded = Math.round(nextPos);
    if (rounded !== lastCenterRef.current) {
      lastCenterRef.current = rounded;
      const list = itemsRef.current;
      const n = list.length;
      if (n > 0) {
        const idx = loop ? mod(rounded, n) : Math.max(0, Math.min(n - 1, rounded));
        const item = list[idx];
        if (item) onScrubRef.current?.(item.value);
      }
      if (soundRef.current) {
        const now = performance.now();
        if (now - lastTickTimeRef.current >= TICK_MIN_INTERVAL_MS) {
          lastTickTimeRef.current = now;
          playSound("tick", { volume: 0.22 });
        }
      }
    }
  }, [loop]);

  const renderPool = useCallback(() => {
    const list = itemsRef.current;
    const n = list.length;
    if (n === 0) return;

    const pos = posRef.current;
    const baseRow = Math.round(pos);

    for (let slot = 0; slot < POOL_SIZE; slot++) {
      const el = rowRefs.current[slot];
      if (!el) continue;

      const virtualIdx = baseRow + (slot - HALF_POOL);
      const delta = virtualIdx - pos;
      const angle = delta * ANGLE_STEP;

      if (!loop && (virtualIdx < 0 || virtualIdx >= n)) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        continue;
      }

      if (Math.abs(angle) > 95) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        continue;
      }

      const itemIdx = loop ? mod(virtualIdx, n) : virtualIdx;
      const item = list[itemIdx];
      if (!item) continue;

      if (el.textContent !== item.label) {
        el.textContent = item.label;
      }
      el.dataset.virtualIdx = String(virtualIdx);

      const rad = (angle * Math.PI) / 180;
      const opacity = Math.max(0.12, Math.pow(Math.max(0, Math.cos(rad)), 1.35));
      const scaleX = Math.max(0.84, 1 - Math.abs(delta) * 0.032);
      const isCenter = Math.abs(delta) < 0.45;

      el.style.opacity = String(opacity);
      el.style.pointerEvents = "auto";
      el.style.fontWeight = isCenter ? "600" : "400";
      el.style.color = isCenter ? "var(--color-fg)" : "var(--color-fg-muted)";
      el.style.transform = reducedRef.current
        ? `translate3d(0, calc(-50% + ${delta * ROW_HEIGHT}px), 0)`
        : `translate3d(0, -50%, 0) rotateX(${-angle}deg) translateZ(${CYLINDER_RADIUS}px) scaleX(${scaleX})`;
    }
  }, [loop]);

  const commitAt = useCallback(
    (finalIdx: number) => {
      const list = itemsRef.current;
      const n = list.length;
      if (n === 0) return;
      const clampedIdx = loop ? mod(finalIdx, n) : Math.max(0, Math.min(n - 1, finalIdx));
      if (loop) {
        posRef.current = clampedIdx;
      } else {
        posRef.current = clampedIdx;
      }
      lastCenterRef.current = Math.round(posRef.current);
      renderPool();
      setA11yIndex(clampedIdx);
      const item = list[clampedIdx];
      if (item) onCommitRef.current(item.value);
    },
    [loop, renderPool],
  );

  // Reshaped exponential glide to exact whole row, or critically-damped settle at bounds
  const animateToTarget = useCallback(
    (target: number, initialVelocityRowsPerMs = 0) => {
      stopAnim();
      const list = itemsRef.current;
      const n = list.length;
      const boundedTarget = loop ? target : Math.max(0, Math.min(n - 1, target));

      if (reducedRef.current) {
        commitAt(boundedTarget);
        return;
      }

      const startPos = posRef.current;
      const startTime = performance.now();
      const isOutOfBounds = !loop && (startPos < 0 || startPos > n - 1);

      // Critically-damped spring for rubber-band return, exponential glide for normal flick/tap
      const step = (now: number) => {
        const elapsed = now - startTime;

        if (isOutOfBounds) {
          // Critically damped spring: x(t) = target + (x0 + (v0 + w*x0)*t) * e^(-w*t)
          const w = 1 / 110; // ~110ms time constant, zero bounce
          const x0 = startPos - boundedTarget;
          const nextPos =
            boundedTarget +
            (x0 + (initialVelocityRowsPerMs + w * x0) * elapsed) *
              Math.exp(-w * elapsed);
          posRef.current = nextPos;
          maybeTick(nextPos);
          renderPool();

          if (Math.abs(nextPos - boundedTarget) < 0.002 && elapsed > 60) {
            commitAt(boundedTarget);
            return;
          }
        } else {
          // Reshaped exponential glide: lands exactly on boundedTarget without snapping
          const factor = Math.exp(-elapsed / TAU_MS);
          const nextPos = boundedTarget - (boundedTarget - startPos) * factor;
          posRef.current = nextPos;
          maybeTick(nextPos);
          renderPool();

          if (Math.abs(boundedTarget - nextPos) < 0.0025) {
            commitAt(boundedTarget);
            return;
          }
        }

        rafRef.current = window.requestAnimationFrame(step);
      };

      rafRef.current = window.requestAnimationFrame(step);
    },
    [commitAt, loop, maybeTick, renderPool, stopAnim],
  );

  // Sync external selectedValue changes when not dragging/animating
  useEffect(() => {
    if (dragRef.current.active) return;
    const currentWrapped = loop
      ? mod(Math.round(posRef.current), items.length)
      : Math.round(posRef.current);
    if (currentWrapped !== selectedIdx) {
      stopAnim();
      posRef.current = selectedIdx;
      lastCenterRef.current = selectedIdx;
      setA11yIndex(selectedIdx);
    }
    renderPool();
  }, [items, loop, renderPool, selectedIdx, stopAnim]);

  useEffect(() => {
    return () => {
      stopAnim();
      if (typeBufferRef.current.timer !== null) {
        window.clearTimeout(typeBufferRef.current.timer);
      }
    };
  }, [stopAnim]);

  // Wheel support (non-passive so we prevent page scroll cleanly)
  const wheelCommitTimerRef = useRef<number | null>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      stopAnim();
      const deltaRows = e.deltaY / ROW_HEIGHT;
      const n = itemsRef.current.length;
      let nextPos = posRef.current + deltaRows * 0.65;
      if (!loop) {
        if (nextPos < 0) nextPos = rubberBand(nextPos);
        else if (nextPos > n - 1) nextPos = n - 1 + rubberBand(nextPos - (n - 1));
      }
      posRef.current = nextPos;
      maybeTick(nextPos);
      renderPool();

      if (wheelCommitTimerRef.current !== null) {
        window.clearTimeout(wheelCommitTimerRef.current);
      }
      wheelCommitTimerRef.current = window.setTimeout(() => {
        animateToTarget(Math.round(posRef.current));
      }, 90);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
      if (wheelCommitTimerRef.current !== null) {
        window.clearTimeout(wheelCommitTimerRef.current);
      }
    };
  }, [animateToTarget, loop, maybeTick, renderPool, stopAnim]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    stopAnim();
    e.currentTarget.setPointerCapture(e.pointerId);
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      lastY: e.clientY,
      moved: false,
      samples: [{ t: now, pos: posRef.current }],
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dy = e.clientY - drag.lastY;
    if (Math.abs(e.clientY - drag.startY) > 4) {
      drag.moved = true;
    }
    drag.lastY = e.clientY;

    const n = itemsRef.current.length;
    const rawNext = posRef.current - dy / ROW_HEIGHT;

    let nextPos = rawNext;
    if (!loop) {
      if (rawNext < 0) nextPos = rubberBand(rawNext);
      else if (rawNext > n - 1) nextPos = n - 1 + rubberBand(rawNext - (n - 1));
    }

    posRef.current = nextPos;
    maybeTick(nextPos);
    renderPool();

    const now = performance.now();
    drag.samples.push({ t: now, pos: nextPos });
    // Keep only last 110ms of samples for clean release velocity
    while (drag.samples.length > 2 && now - drag.samples[0].t > 110) {
      drag.samples.shift();
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;

    if (!drag.moved) {
      // Tapping above or below center turns the tapped row to center
      const rect = e.currentTarget.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const offsetRows = Math.round((e.clientY - centerY) / ROW_HEIGHT);
      if (offsetRows !== 0) {
        animateToTarget(Math.round(posRef.current) + offsetRows);
        return;
      }
      animateToTarget(Math.round(posRef.current));
      return;
    }

    const now = performance.now();
    const samples = drag.samples;
    let velocity = 0; // rows / ms
    if (samples.length >= 2) {
      const oldest = samples[0];
      const latest = samples[samples.length - 1];
      const dt = Math.max(8, now - oldest.t);
      if (now - latest.t < 75) {
        velocity = (latest.pos - oldest.pos) / dt;
      }
    }

    // Clamp extreme flick speeds
    velocity = Math.max(-0.08, Math.min(0.08, velocity));

    const predictedStop = posRef.current + velocity * TAU_MS;
    const targetRow = Math.round(predictedStop);
    animateToTarget(targetRow, velocity);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const n = itemsRef.current.length;
    if (n === 0) return;

    if (e.key === "ArrowUp") {
      e.preventDefault();
      animateToTarget(Math.round(posRef.current) - 1);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      animateToTarget(Math.round(posRef.current) + 1);
      return;
    }
    if (e.key === "PageUp") {
      e.preventDefault();
      animateToTarget(Math.round(posRef.current) - 5);
      return;
    }
    if (e.key === "PageDown") {
      e.preventDefault();
      animateToTarget(Math.round(posRef.current) + 5);
      return;
    }
    if (e.key === "Home" && !loop) {
      e.preventDefault();
      animateToTarget(0);
      return;
    }
    if (e.key === "End" && !loop) {
      e.preventDefault();
      animateToTarget(n - 1);
      return;
    }

    // Typing support (digits or letters)
    if (e.key.length === 1 && /^[a-z0-9]$/i.test(e.key)) {
      e.preventDefault();
      const buf = typeBufferRef.current;
      if (buf.timer !== null) window.clearTimeout(buf.timer);
      buf.text = (buf.text + e.key.toLowerCase()).slice(-4);
      buf.timer = window.setTimeout(() => {
        buf.text = "";
      }, 700);

      const query = buf.text;
      const matchIdx = itemsRef.current.findIndex(
        (item) =>
          item.label.toLowerCase().startsWith(query) ||
          String(item.value) === query,
      );
      if (matchIdx >= 0) {
        if (loop) {
          const cur = Math.round(posRef.current);
          const curMod = mod(cur, n);
          let diff = matchIdx - curMod;
          if (diff > n / 2) diff -= n;
          if (diff < -n / 2) diff += n;
          animateToTarget(cur + diff);
        } else {
          animateToTarget(matchIdx);
        }
      }
    }
  };

  const activeItem = items[a11yIndex];

  return (
    <div
      ref={containerRef}
      role="spinbutton"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuenow={activeItem?.value ?? 0}
      aria-valuemin={items[0]?.value ?? 0}
      aria-valuemax={items[items.length - 1]?.value ?? 0}
      aria-valuetext={activeItem?.label ?? ""}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      style={{
        height: 196,
        touchAction: "none",
        perspective: reduced ? undefined : "700px",
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative z-10 overflow-hidden cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-1 focus-visible:ring-primary/60 rounded-lg",
        widthClass,
      )}
    >
      {Array.from({ length: POOL_SIZE }).map((_, slot) => (
        <div
          key={slot}
          ref={(el) => {
            rowRefs.current[slot] = el;
          }}
          style={{
            height: ROW_HEIGHT,
            top: "50%",
            backfaceVisibility: "hidden",
          }}
          className={cn(
            "absolute inset-x-0 flex items-center px-1.5 text-sm tabular-nums select-none",
            align === "left" && "justify-start",
            align === "center" && "justify-center",
            align === "right" && "justify-end",
          )}
        />
      ))}
    </div>
  );
}

export function DateReel({
  value: controlledValue,
  defaultValue,
  onChange,
  onScrub,
  mode: modeProp,
  granularity,
  dateOrder = "dmy",
  monthFormat,
  hourFormat = "12",
  minYear = 1970,
  maxYear = 2040,
  variant = "surface",
  sound = false,
  className,
}: DateReelProps) {
  const reduced = useReducedMotion();
  const mode: DateReelMode =
    granularity === "month-year" ? "month-year" : (modeProp ?? "datetime");
  const resolvedMonthFormat: DateReelMonthFormat =
    monthFormat ?? (mode === "month-year" ? "long" : "short");

  const isControlled = controlledValue !== undefined;
  const [internalDate, setInternalDate] = useState<Date>(
    () => defaultValue ?? new Date(2026, 0, 1, 9, 30, 0, 0),
  );

  useEffect(() => {
    if (!isControlled && !defaultValue) {
      setInternalDate(new Date());
    }
  }, [isControlled, defaultValue]);

  const current = isControlled ? controlledValue : internalDate;

  const year = current.getFullYear();
  const month = current.getMonth();
  const day = current.getDate();
  const hours24 = current.getHours();
  const minute = current.getMinutes();
  const isPM = hours24 >= 12;
  const hour12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  const daysInMonth = useMemo(
    () => new Date(year, month + 1, 0).getDate(),
    [year, month],
  );

  const monthItems = useMemo<WheelItem[]>(() => {
    if (resolvedMonthFormat === "numeric") {
      return Array.from({ length: 12 }, (_, idx) => ({
        label: String(idx + 1).padStart(2, "0"),
        value: idx,
      }));
    }
    const labels = resolvedMonthFormat === "long" ? MONTHS : SHORT_MONTHS;
    return labels.map((label, idx) => ({ label, value: idx }));
  }, [resolvedMonthFormat]);

  const dayItems = useMemo<WheelItem[]>(
    () =>
      Array.from({ length: daysInMonth }, (_, i) => ({
        label: String(i + 1),
        value: i + 1,
      })),
    [daysInMonth],
  );

  const yearItems = useMemo<WheelItem[]>(() => {
    const list: WheelItem[] = [];
    for (let y = minYear; y <= maxYear; y++) {
      list.push({ label: String(y), value: y });
    }
    return list;
  }, [minYear, maxYear]);

  const hourItems = useMemo<WheelItem[]>(() => {
    if (hourFormat === "24") {
      return Array.from({ length: 24 }, (_, i) => ({
        label: String(i).padStart(2, "0"),
        value: i,
      }));
    }
    return Array.from({ length: 12 }, (_, i) => ({
      label: String(i + 1),
      value: i + 1,
    }));
  }, [hourFormat]);

  const minuteItems = useMemo<WheelItem[]>(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        label: String(i).padStart(2, "0"),
        value: i,
      })),
    [],
  );

  const ampmItems = useMemo<WheelItem[]>(
    () => [
      { label: "AM", value: 0 },
      { label: "PM", value: 1 },
    ],
    [],
  );

  const buildDate = useCallback(
    (patch: {
      year?: number;
      month?: number;
      day?: number;
      hours24?: number;
      minute?: number;
    }) => {
      const nextY = patch.year ?? year;
      const nextM = patch.month ?? month;
      const maxD = new Date(nextY, nextM + 1, 0).getDate();
      const nextD = Math.min(patch.day ?? day, maxD);
      const nextH = patch.hours24 ?? hours24;
      const nextMin = patch.minute ?? minute;
      return new Date(nextY, nextM, nextD, nextH, nextMin, 0, 0);
    },
    [day, hours24, minute, month, year],
  );

  const commit = useCallback(
    (patch: {
      year?: number;
      month?: number;
      day?: number;
      hours24?: number;
      minute?: number;
    }) => {
      const next = buildDate(patch);
      if (!isControlled) setInternalDate(next);
      onChange?.(next);
    },
    [buildDate, isControlled, onChange],
  );

  const emitScrub = useCallback(
    (patch: {
      year?: number;
      month?: number;
      day?: number;
      hours24?: number;
      minute?: number;
    }) => {
      if (!onScrub) return;
      onScrub(buildDate(patch));
    },
    [buildDate, onScrub],
  );

  const showDate = mode === "datetime" || mode === "date" || mode === "month-year";
  const showDay = mode === "datetime" || mode === "date";
  const showTime = mode === "datetime" || mode === "time";

  const monthWidthClass =
    resolvedMonthFormat === "long"
      ? "w-24 shrink-0"
      : resolvedMonthFormat === "numeric"
        ? "w-11 shrink-0"
        : "w-14 shrink-0";

  const monthWheel = (
    <DrumWheel
      key="month"
      ariaLabel="Month"
      items={monthItems}
      selectedValue={month}
      loop
      sound={sound}
      reduced={reduced}
      onScrub={(m) => emitScrub({ month: m })}
      onCommit={(m) => commit({ month: m })}
      widthClass={monthWidthClass}
    />
  );

  const dayWheel = (
    <DrumWheel
      key="day"
      ariaLabel="Day"
      items={dayItems}
      selectedValue={Math.min(day, daysInMonth)}
      loop
      sound={sound}
      reduced={reduced}
      onScrub={(d) => emitScrub({ day: d })}
      onCommit={(d) => commit({ day: d })}
      widthClass="w-10 shrink-0"
    />
  );

  const yearWheel = (
    <DrumWheel
      key="year"
      ariaLabel="Year"
      items={yearItems}
      selectedValue={year}
      loop={false}
      sound={sound}
      reduced={reduced}
      onScrub={(y) => emitScrub({ year: y })}
      onCommit={(y) => commit({ year: y })}
      widthClass="w-14 shrink-0"
    />
  );

  return (
    <div
      className={cn(
        "relative flex w-fit items-center gap-0.5 overflow-hidden rounded-2xl px-3 py-1 select-none",
        variant === "glass"
          ? "bg-white/[0.06] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.28)]"
          : "bg-surface",
        className,
      )}
    >
      {/* Flat center selection band */}
      <div
        aria-hidden="true"
        style={{ height: ROW_HEIGHT }}
        className={cn(
          "pointer-events-none absolute inset-x-2 top-1/2 -translate-y-1/2 rounded-xl",
          variant === "glass" ? "bg-white/[0.1]" : "bg-subtle/75",
        )}
      />

      {showDate && (
        <>
          {showDay && dateOrder === "dmy" ? (
            <>
              {dayWheel}
              {monthWheel}
            </>
          ) : (
            <>
              {monthWheel}
              {showDay && dayWheel}
            </>
          )}
          {yearWheel}
        </>
      )}

      {showTime && (
        <>
          <DrumWheel
            ariaLabel="Hour"
            items={hourItems}
            selectedValue={hourFormat === "24" ? hours24 : hour12}
            loop
            sound={sound}
            reduced={reduced}
            onCommit={(h) => {
              if (hourFormat === "24") {
                commit({ hours24: h });
              } else {
                const nextH24 = (h % 12) + (isPM ? 12 : 0);
                commit({ hours24: nextH24 });
              }
            }}
            widthClass="w-10 shrink-0"
          />
          <DrumWheel
            ariaLabel="Minute"
            items={minuteItems}
            selectedValue={minute}
            loop
            sound={sound}
            reduced={reduced}
            onCommit={(m) => commit({ minute: m })}
            widthClass="w-10 shrink-0"
          />
          {hourFormat === "12" && (
            <DrumWheel
              ariaLabel="AM or PM"
              items={ampmItems}
              selectedValue={isPM ? 1 : 0}
              loop={false}
              sound={sound}
              reduced={reduced}
              onCommit={(pm) => {
                const base = hours24 % 12;
                commit({ hours24: pm === 1 ? base + 12 : base });
              }}
              widthClass="w-11 shrink-0"
            />
          )}
        </>
      )}
    </div>
  );
}

export default DateReel;
