"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { useComponentSound, type SoundProfile } from "@/lib/sound-engine";
import styles from "./Slider.module.css";

export type SliderProps = {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  bars?: number;
  height?: number;
  restHeight?: number;
  gap?: number;
  fillColor?: string;
  trackColor?: string;
  crestColor?: string;
  sensitivity?: number;
  reach?: number;
  skew?: number;
  glide?: number;
  smoothing?: number;
  showValue?: boolean;
  formatValue?: (value: number) => string;
  disabled?: boolean;
  sound?: SoundProfile;
  volume?: number;
  ariaLabel?: string;
  className?: string;
  id?: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function formatNumber(value: number) {
  return String(value);
}

export function Slider({
  value,
  defaultValue = 50,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  bars = 32,
  height = 56,
  restHeight = 12,
  gap = 4,
  fillColor = "var(--color-fg)",
  trackColor = "var(--color-border)",
  crestColor = "",
  sensitivity = 1,
  reach = 6,
  skew = 0.6,
  glide = 0.3,
  smoothing = 100,
  showValue = false,
  formatValue = formatNumber,
  disabled = false,
  sound = "hush",
  volume = 0.2,
  ariaLabel = "Value",
  className,
  id,
}: SliderProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const count = Number.isFinite(bars) ? clamp(Math.round(bars), 1, 256) : 32;
  const upper = Math.max(min, max);
  const span = upper - min;
  const increment = Number.isFinite(step) && step > 0 ? step : 1;

  function snap(next: number) {
    const lastNotch = Math.floor(span / increment + 1e-9);
    const notch = clamp(Math.round((next - min) / increment), 0, lastNotch);
    return clamp(Number((min + notch * increment).toPrecision(15)), min, upper);
  }

  const current = snap(value ?? internalValue);
  const position = span === 0 ? 0 : (current - min) / span;
  const formatted = formatValue(current);
  const readoutWidth = showValue ? Math.max(3, formatValue(min).length, formatValue(upper).length) : 0;
  const inputRef = useRef<HTMLInputElement>(null);
  const barsRef = useRef<HTMLSpanElement>(null);
  const lastCommitted = useRef(current);
  const pointer = useRef<{ id: number; position: number; time: number; direction: number } | null>(null);
  const frame = useRef(0);
  const tick = useRef<(time: number) => void>(() => {});
  const reduceMotion = useRef<MediaQueryList>(null);
  const motion = useRef({ position, speed: 0, sample: 0, sampleTime: 0, pulse: 0, lastTime: 0 });
  const { slide } = useComponentSound({ sound, volume });

  function schedule() {
    if (frame.current) return;
    frame.current = requestAnimationFrame((time) => {
      frame.current = 0;
      tick.current(time);
    });
  }

  useLayoutEffect(() => {
    lastCommitted.current = current;
    tick.current = (time) => {
      const state = motion.current;
      const reduced = disabled || reduceMotion.current?.matches;
      const elapsed = state.lastTime ? clamp(time - state.lastTime, 1, 64) : 16;
      state.lastTime = time;

      const sample = pointer.current && time - state.sampleTime < 65 ? state.sample : 0;
      state.speed += (sample - state.speed) * (1 - Math.exp(-elapsed / Math.max(1, smoothing)));
      state.pulse *= Math.exp(-elapsed / 95);
      state.position += (position - state.position) * (1 - Math.exp(-elapsed / Math.max(1, glide * 1000 / 3)));
      if (reduced || Math.abs(position - state.position) < 0.0005) state.position = position;

      const strength = reduced ? 0 : clamp(Math.abs(state.speed) * Math.max(0, sensitivity) / 42 + state.pulse, 0, 1);
      const halfWidth = Math.max(0, reach) * (0.35 + 0.65 * strength);
      const bias = Math.max(0, skew);
      const direction = Math.sign(state.speed) || pointer.current?.direction || 1;
      const lit = Math.round(state.position * count);

      barsRef.current?.setAttribute("data-painted", "");
      for (const [index, bar] of Array.from(barsRef.current?.children ?? []).entries()) {
        if (!(bar instanceof HTMLElement)) continue;
        const distance = index + 0.5 - state.position * count;
        const behind = distance * direction < 0;
        const width = behind ? halfWidth * (1 + bias) : halfWidth / (1 + bias);
        const falloff = width > 0 ? clamp(1 - Math.abs(distance) / width, 0, 1) : 0;
        const lift = strength * falloff * falloff;
        bar.style.setProperty("--lift", String(lift));
        if (crestColor) bar.style.setProperty("--crest-mix", `${lift * 100}%`);
        bar.toggleAttribute("data-lit", index < lit);
      }

      if (!reduced && (Math.abs(state.speed) > 0.02 || state.pulse > 0.002 || state.position !== position || sample !== 0)) {
        schedule();
      } else {
        state.lastTime = 0;
      }
    };
    schedule();
  }, [current, position, count, disabled, smoothing, glide, sensitivity, reach, skew, crestColor]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = media;
    media.addEventListener("change", schedule);
    return () => {
      media.removeEventListener("change", schedule);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, []);

  function commit(next: number, pulse: boolean) {
    const snapped = snap(next);
    if (snapped === lastCommitted.current) return;
    lastCommitted.current = snapped;
    if (pulse) motion.current.pulse = 0.55;
    if (value === undefined) setInternalValue(snapped);
    const progress = span === 0 ? 0 : (snapped - min) / span;
    slide(progress);
    onChange?.(snapped);
    schedule();
  }

  function movePointer(event: PointerEvent<HTMLSpanElement>) {
    const active = pointer.current;
    if (disabled || !active || active.id !== event.pointerId) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width) return;
    let next = clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
    if (event.currentTarget.matches(":dir(rtl)")) next = 1 - next;

    const delta = next - active.position;
    if (delta !== 0) active.direction = Math.sign(delta);
    motion.current.sample = clamp(delta * count * 1000 / Math.max(8, event.timeStamp - active.time), -180, 180);
    motion.current.sampleTime = performance.now();
    active.position = next;
    active.time = event.timeStamp;
    commit(min + next * span, span > 0 && increment >= span / count);
    schedule();
  }

  function releasePointer(event: PointerEvent<HTMLSpanElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    motion.current.sample = 0;
    schedule();
  }

  const ceiling = Math.max(0, height);
  const style = {
    "--slider-height": `${ceiling}px`,
    "--slider-rest-height": `${clamp(restHeight, 0, ceiling)}px`,
    "--slider-gap": `${Math.max(0, gap)}px`,
    "--slider-fill": fillColor,
    "--slider-track": trackColor,
    "--slider-crest": crestColor || "transparent",
    "--slider-readout-width": `${readoutWidth}ch`,
  } as CSSProperties;

  return (
    <span
      className={className ? `${styles.root} ${className}` : styles.root}
      style={style}
      data-disabled={disabled}
    >
      <span
        className={styles.track}
        onPointerDown={(event) => {
          if (disabled || !event.isPrimary || event.button !== 0) return;
          event.preventDefault();
          inputRef.current?.focus({ preventScroll: true });
          event.currentTarget.setPointerCapture(event.pointerId);
          const bounds = event.currentTarget.getBoundingClientRect();
          let start = bounds.width ? clamp((event.clientX - bounds.left) / bounds.width, 0, 1) : 0;
          if (event.currentTarget.matches(":dir(rtl)")) start = 1 - start;
          pointer.current = { id: event.pointerId, position: start, time: event.timeStamp, direction: 1 };
          movePointer(event);
        }}
        onPointerMove={movePointer}
        onPointerUp={(event) => {
          movePointer(event);
          releasePointer(event);
        }}
        onPointerCancel={releasePointer}
        onLostPointerCapture={releasePointer}
      >
        <input
          ref={inputRef}
          id={id}
          type="range"
          className={styles.input}
          aria-label={ariaLabel}
          aria-valuetext={formatValue === formatNumber ? undefined : formatted}
          min={min}
          max={upper}
          step={increment}
          value={current}
          disabled={disabled}
          onChange={(event) => commit(event.currentTarget.valueAsNumber, true)}
        />
        <span ref={barsRef} className={styles.bars} aria-hidden="true">
          {Array.from({ length: count }, (_, index) => (
            <span
              className={styles.bar}
              key={index}
              data-initial-lit={index < Math.round(position * count) ? "" : undefined}
              data-crest={crestColor ? "" : undefined}
            />
          ))}
        </span>
      </span>
      {showValue && <span className={styles.value} aria-hidden="true" title={formatted}>{formatted}</span>}
    </span>
  );
}
