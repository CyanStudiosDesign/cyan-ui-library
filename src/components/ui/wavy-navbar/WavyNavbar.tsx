"use client";

import {
  useLayoutEffect, useRef, useState,
  type ComponentPropsWithoutRef, type MouseEvent, type ReactNode,
} from "react";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";
import styles from "./WavyNavbar.module.css";

export interface WavyNavbarItem {
  value: string;
  label: ReactNode;
  href?: string;
  disabled?: boolean;
}

export interface WavyNavbarProps extends Omit<ComponentPropsWithoutRef<"nav">, "children"> {
  items: readonly WavyNavbarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, item: WavyNavbarItem) => void;
  hoverPreview?: boolean;
  /** Higher values give the pill a slower spring, from 0 to 1. */
  smoothness?: number;
  size?: "md" | "sm";
}

export function WavyNavbar({
  items, value, defaultValue, onValueChange,
  hoverPreview = true, smoothness = .5, size = "md", className, ...props
}: WavyNavbarProps) {
  const [selection, setSelection] = useState(defaultValue);
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const selected = value ?? selection ?? items.find((item) => !item.disabled)?.value;
  const canPreview = (id: string | undefined) => items.some((item) => item.value === id && !item.disabled);
  const target = (hoverPreview && canPreview(hovered) ? hovered : undefined) ??
    (canPreview(focused) ? focused : undefined) ?? selected;

  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const motion = useRef({ left: 0, width: 0, xSpeed: 0, widthSpeed: 0, ready: false });
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;
    if (!track || !pill) return;
    const links = Array.from(track.querySelectorAll<HTMLElement>("[data-wavy-item]"));
    const active = links.find((link) => link.dataset.wavyItem === target);
    const state = motion.current;
    let frame = 0;
    let last = 0;
    let left = 0;
    let width = 0;
    const frequency = 23 - 10 * clamp(smoothness);

    if (!active) {
      state.ready = false;
      pill.hidden = true;
      return;
    }

    function paint() {
      if (!pill) return;
      const stretch = Math.min(Math.abs(state.xSpeed) * .038, state.width * .18);
      pill.style.width = `${state.width + stretch}px`;
      pill.style.transform = `translateX(${state.left - stretch / 2}px) scaleY(${1 - stretch / Math.max(1, state.width) * .68})`;
    }

    function tick(now: number) {
      const elapsed = clamp((now - last) / 1000, 0, .05);
      const steps = Math.max(1, Math.ceil(elapsed / .006));
      last = now;
      for (let i = 0; i < steps; i++) {
        const x = stepWavySpring(state.left, state.xSpeed, left, frequency, .66, elapsed / steps);
        const w = stepWavySpring(state.width, state.widthSpeed, width, frequency, .73, elapsed / steps);
        state.left = x.value;
        state.xSpeed = x.velocity;
        state.width = w.value;
        state.widthSpeed = w.velocity;
      }
      const settled = Math.abs(state.left - left) + Math.abs(state.width - width) < .15 &&
        Math.abs(state.xSpeed) + Math.abs(state.widthSpeed) < 1;
      if (settled) {
        Object.assign(state, { left, width, xSpeed: 0, widthSpeed: 0 });
      }
      paint();
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    function measure() {
      if (!active || !track || !pill) return;
      left = active.offsetLeft;
      width = active.offsetWidth;
      if (!state.ready || reduced) {
        Object.assign(state, { left, width, xSpeed: 0, widthSpeed: 0, ready: true });
        pill.hidden = false;
        track.dataset.measured = "";
        paint();
      } else if (!frame && (left !== state.left || width !== state.width)) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    links.forEach((link) => observer.observe(link));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, reduced, smoothness, items]);

  function activate(event: MouseEvent<HTMLElement>, item: WavyNavbarItem) {
    if (item.disabled || item.value === selected || event.defaultPrevented) return;
    if (item.href && (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)) return;
    if (value === undefined) setSelection(item.value);
    onValueChange?.(item.value, item);
  }

  return (
    <nav {...props} aria-label={props["aria-label"] ?? "Navigation"}
      data-size={size}
      className={[styles.navbar, className].filter(Boolean).join(" ")}>
      <div ref={trackRef} className={styles.track}
        onPointerLeave={() => setHovered(undefined)}>
        <span ref={pillRef} aria-hidden="true" hidden className={styles.pill} />
        {items.map((item) => {
          const current = item.value === selected;
          const shared = {
            "data-wavy-item": item.value,
            "data-highlight": item.value === target ? "" : undefined,
            className: styles.item,
            onPointerEnter: (event: React.PointerEvent<HTMLElement>) => {
              if (hoverPreview && event.pointerType !== "touch") {
                setHovered(item.disabled ? undefined : item.value);
              }
            },
            onFocus: (event: React.FocusEvent<HTMLElement>) => {
              if (event.currentTarget.matches(":focus-visible")) setFocused(item.value);
            },
            onBlur: () => setFocused(undefined),
            onClick: (event: MouseEvent<HTMLElement>) => activate(event, item),
          };
          return item.href && !item.disabled ? (
            <a key={item.value} {...shared} href={item.href} aria-current={current ? "page" : undefined}>
              {item.label}
            </a>
          ) : (
            <button key={item.value} {...shared} type="button" disabled={item.disabled}
              aria-pressed={current}>
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
