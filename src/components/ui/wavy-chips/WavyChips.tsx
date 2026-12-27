"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";
import styles from "./WavyChips.module.css";

export interface WavyChipItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface WavyChipsProps
  extends Omit<ComponentPropsWithoutRef<"div">, "children" | "onChange"> {
  items: readonly WavyChipItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, item: WavyChipItem) => void;
  /** Spring smoothness from 0 (snappy) to 1 (fluid). */
  smoothness?: number;
  /** Sound volume multiplier (0..1). */
  volume?: number;
}

export function WavyChips({
  items,
  value,
  defaultValue,
  onValueChange,
  smoothness = 0.45,
  volume,
  className,
  ...props
}: WavyChipsProps) {
  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? items.find((item) => !item.disabled)?.value,
  );
  const selected =
    value ?? internalValue ?? items.find((item) => !item.disabled)?.value;

  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const motion = useRef({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    xSpeed: 0,
    ySpeed: 0,
    wSpeed: 0,
    ready: false,
  });
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;
    if (!track || !pill) return;

    const buttons = Array.from(
      track.querySelectorAll<HTMLElement>("[data-wavy-chip]"),
    );
    const active = buttons.find((el) => el.dataset.wavyChip === selected);
    const state = motion.current;
    let frame = 0;
    let last = 0;
    let left = 0;
    let top = 0;
    let width = 0;
    let height = 0;
    const frequency = 23 - 10 * clamp(smoothness);

    if (!active) {
      state.ready = false;
      pill.hidden = true;
      return;
    }

    function paint() {
      if (!pill) return;
      const stretch = Math.min(
        Math.abs(state.xSpeed) * 0.035,
        state.width * 0.16,
      );
      pill.style.width = `${state.width + stretch}px`;
      pill.style.height = `${state.height}px`;
      pill.style.transform = `translate3d(${state.left - stretch / 2}px, ${state.top}px, 0) scaleY(${
        1 - (stretch / Math.max(1, state.width)) * 0.62
      })`;
    }

    function tick(now: number) {
      const elapsed = clamp((now - last) / 1000, 0, 0.05);
      const steps = Math.max(1, Math.ceil(elapsed / 0.006));
      last = now;
      for (let i = 0; i < steps; i++) {
        const x = stepWavySpring(
          state.left,
          state.xSpeed,
          left,
          frequency,
          0.66,
          elapsed / steps,
        );
        const y = stepWavySpring(
          state.top,
          state.ySpeed,
          top,
          frequency,
          0.7,
          elapsed / steps,
        );
        const w = stepWavySpring(
          state.width,
          state.wSpeed,
          width,
          frequency,
          0.73,
          elapsed / steps,
        );
        state.left = x.value;
        state.xSpeed = x.velocity;
        state.top = y.value;
        state.ySpeed = y.velocity;
        state.width = w.value;
        state.wSpeed = w.velocity;
      }
      paint();
      const settled =
        Math.abs(left - state.left) < 0.25 &&
        Math.abs(top - state.top) < 0.25 &&
        Math.abs(width - state.width) < 0.25 &&
        Math.abs(state.xSpeed) < 0.5 &&
        Math.abs(state.ySpeed) < 0.5 &&
        Math.abs(state.wSpeed) < 0.5;
      if (!settled) {
        frame = requestAnimationFrame(tick);
      } else {
        state.left = left;
        state.top = top;
        state.width = width;
        state.xSpeed = 0;
        state.ySpeed = 0;
        state.wSpeed = 0;
        paint();
        frame = 0;
      }
    }

    function measure() {
      if (!track || !pill || !active) return;
      left = active.offsetLeft;
      top = active.offsetTop;
      width = active.offsetWidth;
      height = active.offsetHeight;
      pill.hidden = false;
      if (reduced || !state.ready) {
        state.left = left;
        state.top = top;
        state.width = width;
        state.height = height;
        state.xSpeed = 0;
        state.ySpeed = 0;
        state.wSpeed = 0;
        state.ready = true;
        paint();
        return;
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    buttons.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [selected, smoothness, reduced, items]);

  function handleSelect(item: WavyChipItem) {
    if (item.disabled || item.value === selected) return;
    if (value === undefined) {
      setInternalValue(item.value);
    }
    playSound("tick", { volume });
    onValueChange?.(item.value, item);
  }

  return (
    <div className={cn(styles.chips, className)} {...props}>
      <div ref={trackRef} className={styles.track} role="group">
        <span ref={pillRef} aria-hidden="true" hidden className={styles.pill} />
        {items.map((item) => {
          const isSelected = item.value === selected;
          return (
            <button
              key={item.value}
              type="button"
              disabled={item.disabled}
              aria-pressed={isSelected}
              data-wavy-chip={item.value}
              onClick={() => handleSelect(item)}
              className={cn(styles.item, "focus-ring-visible")}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default WavyChips;
