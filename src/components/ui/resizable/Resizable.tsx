"use client";

import { cn } from "@/lib/cn";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";
import { useEffect, useRef, useState } from "react";

export type ResizableProps = {
  leftPanel: React.ReactNode;
  rightPanel: React.ReactNode;
  defaultLeftWidth?: number;
  minLeftWidth?: number;
  maxLeftWidth?: number;
  snapThreshold?: number;
  showHandle?: boolean;
  className?: string;
  leftClassName?: string;
  rightClassName?: string;
  dividerClassName?: string;
  direction?: "horizontal" | "vertical";
};

export default function Resizable({
  leftPanel,
  rightPanel,
  defaultLeftWidth = 50,
  minLeftWidth = 0,
  maxLeftWidth = 100,
  snapThreshold = 8,
  showHandle = true,
  className,
  leftClassName,
  rightClassName,
  dividerClassName,
  direction = "horizontal",
}: ResizableProps) {
  const [leftWidth, setLeftWidth] = useState(defaultLeftWidth);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const isHorizontal = direction === "horizontal";

  const motionRef = useRef({
    stretch: 0,
    speed: 0,
    target: 0,
    lastPos: 0,
    lastTime: 0,
    frame: 0,
  });

  useEffect(() => {
    setLeftWidth(defaultLeftWidth);
  }, [defaultLeftWidth]);

  useEffect(() => {
    const m = motionRef.current;
    if (reduced) return;

    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = clamp((now - last) / 1000, 0, 0.05);
      last = now;
      const s = stepWavySpring(m.stretch, m.speed, m.target, 18, 0.56, elapsed);
      m.stretch = s.value;
      m.speed = s.velocity;

      const handle = handleRef.current;
      if (handle) {
        const stretchAxis = 1 + Math.min(0.22, Math.abs(m.stretch) * 0.18);
        const squashAxis = 1 - Math.min(0.14, Math.abs(m.stretch) * 0.1);
        handle.style.transform = isHorizontal
          ? `scale(${squashAxis}, ${stretchAxis})`
          : `scale(${stretchAxis}, ${squashAxis})`;
      }

      if (Math.abs(m.target - m.stretch) > 0.004 || Math.abs(m.speed) > 0.02) {
        m.frame = requestAnimationFrame(tick);
      } else {
        m.stretch = m.target;
        m.speed = 0;
        m.frame = 0;
        if (handleRef.current) handleRef.current.style.transform = "";
      }
    };

    if (!isDragging) {
      m.target = 0;
      if (!m.frame && Math.abs(m.stretch) > 0.004) {
        m.frame = requestAnimationFrame(tick);
      }
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerSize = isHorizontal ? rect.width : rect.height;
      if (containerSize <= 0) return;

      const pointerPos = isHorizontal
        ? event.clientX - rect.left
        : event.clientY - rect.top;

      const now = performance.now();
      const dt = Math.max(4, now - m.lastTime);
      const velocity = (pointerPos - m.lastPos) / dt;
      m.lastPos = pointerPos;
      m.lastTime = now;
      m.target = clamp(Math.abs(velocity) * 0.65, 0, 1);
      if (!m.frame) {
        last = now;
        m.frame = requestAnimationFrame(tick);
      }

      let nextPercent = (pointerPos / containerSize) * 100;

      if (nextPercent <= minLeftWidth + snapThreshold) {
        nextPercent = minLeftWidth;
      } else if (nextPercent >= maxLeftWidth - snapThreshold) {
        nextPercent = maxLeftWidth;
      }

      const clamped = Math.min(Math.max(nextPercent, minLeftWidth), maxLeftWidth);
      setLeftWidth(clamped);
    };

    const handlePointerUp = () => {
      m.target = 0;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, [isDragging, isHorizontal, minLeftWidth, maxLeftWidth, snapThreshold, reduced]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex h-full w-full select-none",
        !isHorizontal && "flex-col",
        className,
      )}
    >
      <div
        className={cn(
          "overflow-hidden p-0 m-0 border-none",
          isHorizontal ? "h-full min-w-0" : "w-full min-h-0",
          leftWidth === 0 && "hidden pointer-events-none w-0 h-0",
          leftClassName,
        )}
        style={
          isHorizontal
            ? { width: `${leftWidth}%` }
            : { height: `${leftWidth}%` }
        }
      >
        {leftPanel}
      </div>

      <div
        className={cn(
          "relative flex items-center justify-center shrink-0 z-10 bg-border",
          isHorizontal ? "h-full w-px" : "h-px w-full",
          dividerClassName,
        )}
      >
        {showHandle && (
          <button
            ref={handleRef}
            type="button"
            aria-label={isHorizontal ? "Resize panels horizontally" : "Resize panels vertically"}
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              const container = containerRef.current;
              if (container) {
                const rect = container.getBoundingClientRect();
                motionRef.current.lastPos = isHorizontal
                  ? e.clientX - rect.left
                  : e.clientY - rect.top;
                motionRef.current.lastTime = performance.now();
              }
              setIsDragging(true);
            }}
            className={cn(
              "focus-ring-visible absolute z-20 flex items-center justify-center rounded-full border-0 bg-fg-muted/45 transition-colors hover:bg-fg-muted/70",
              isHorizontal
                ? "h-10 w-1.5 cursor-col-resize"
                : "h-1.5 w-10 cursor-row-resize",
              isDragging && "bg-fg-muted/80",
            )}
          />
        )}
      </div>

      <div
        className={cn(
          "overflow-hidden p-0 m-0 border-none",
          isHorizontal ? "h-full min-w-0" : "w-full min-h-0",
          leftWidth === 100 && "hidden pointer-events-none w-0 h-0",
          rightClassName,
        )}
        style={
          isHorizontal
            ? { width: `${100 - leftWidth}%` }
            : { height: `${100 - leftWidth}%` }
        }
      >
        {rightPanel}
      </div>
    </div>
  );
}