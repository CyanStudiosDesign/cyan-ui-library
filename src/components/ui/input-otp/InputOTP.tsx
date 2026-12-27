"use client";
import { useState, useRef, useLayoutEffect } from "react";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

export type InputOTPProps = {
  length?: number;
};

const InputOTP = ({ length = 4 }: InputOTPProps) => {
  const refArr = useRef<(HTMLInputElement | null)[]>([]);
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const [inputArray, setInputArray] = useState(new Array(length).fill(""));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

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

  useLayoutEffect(() => {
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    if (!track || !indicator) return;

    const active = focusedIndex !== null ? refArr.current[focusedIndex] : null;
    const state = motion.current;
    let frame = 0;
    let last = 0;
    let left = 0;
    let top = 0;
    let width = 0;
    let height = 0;
    const frequency = 18;

    if (!active) {
      state.ready = false;
      indicator.hidden = true;
      return;
    }

    function paint() {
      if (!indicator) return;
      const stretch = Math.min(
        Math.abs(state.xSpeed) * 0.025,
        state.width * 0.14,
      );
      indicator.style.width = `${state.width + stretch}px`;
      indicator.style.height = `${state.height}px`;
      indicator.style.transform = `translate3d(${state.left - stretch / 2}px, ${state.top}px, 0) scaleY(${
        1 - (stretch / Math.max(1, state.width)) * 0.4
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
          0.62,
          elapsed / steps,
        );
        const y = stepWavySpring(
          state.top,
          state.ySpeed,
          top,
          frequency,
          0.68,
          elapsed / steps,
        );
        const w = stepWavySpring(
          state.width,
          state.wSpeed,
          width,
          frequency,
          0.7,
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
      if (!track || !indicator || !active) return;
      const trackRect = track.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      left = activeRect.left - trackRect.left;
      top = activeRect.top - trackRect.top;
      width = activeRect.width;
      height = activeRect.height;
      indicator.hidden = false;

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
    observer.observe(active);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [focusedIndex, reduced, length]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const val = e.target.value;
    if (!/^[0-9]*$/.test(val)) return;
    const newInputArray = [...inputArray];
    newInputArray[index] = val;
    setInputArray(newInputArray);
    if (val && index < length - 1) {
      refArr.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !inputArray[index] && index > 0) {
      refArr.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full bg-[var(--color-canvas)]">
      <h1
        className="
          font-semibold
          text-2xl
          leading-[var(--leading-tight)]
          tracking-tight
          mb-2
          text-[var(--color-fg)]
        "
      >
        Enter Otp
      </h1>
      <div ref={trackRef} className="relative flex items-center">
        <span
          ref={indicatorRef}
          aria-hidden="true"
          hidden
          className="pointer-events-none absolute top-0 left-0 z-10 rounded-[var(--radius-md)] border-2 border-white shadow-[0_0_12px_rgba(255,255,255,0.22)]"
        />
        {inputArray.map((value, index) => (
          <input
            type="text"
            ref={(input) => {
              refArr.current[index] = input;
            }}
            key={index}
            className="
              border border-[var(--color-border)]
              h-12 w-12
              rounded-[var(--radius-md)]
              text-xl
              p-[var(--spacing-1)]
              font-[var(--font-medium)]
              m-[var(--spacing-3)]
              text-center
              text-[var(--color-fg-muted)]
              bg-[var(--color-surface)]
              shadow-[var(--shadow-sm)]
              focus:outline-none
              transition-colors duration-[var(--duration-fast)]
            "
            value={value}
            onFocus={() => setFocusedIndex(index)}
            onBlur={(e) => {
              if (!trackRef.current?.contains(e.relatedTarget as Node | null)) {
                setFocusedIndex(null);
              }
            }}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            maxLength={1}
          />
        ))}
      </div>
    </div>
  );
};

export default InputOTP;
