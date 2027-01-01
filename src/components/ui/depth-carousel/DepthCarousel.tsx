"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export interface DepthCarouselItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  image?: string;
  content?: React.ReactNode;
}

export interface DepthCarouselProps {
  items: DepthCarouselItem[];
  initialIndex?: number;
  autoPlay?: boolean;
  interval?: number;
  loop?: boolean;
  showControls?: boolean;
  showIndicators?: boolean;
  variant?: "cards" | "showcase";
  onActiveChange?: (index: number) => void;
  className?: string;
}

export function DepthCarousel({
  items,
  initialIndex = 0,
  autoPlay = false,
  interval = 3500,
  loop = true,
  showControls = true,
  showIndicators = true,
  variant = "cards",
  onActiveChange,
  className,
}: DepthCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, items.length - 1)),
  );
  const [hovered, setHovered] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const total = items.length;

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return;
      if (loop) {
        const wrapped = ((next % total) + total) % total;
        if (wrapped !== activeIndex) {
          playSound("tick", { volume: 0.35 });
          onActiveChange?.(wrapped);
        }
        setActiveIndex(wrapped);
      } else {
        const clamped = Math.min(Math.max(0, next), total - 1);
        if (clamped !== activeIndex) {
          playSound("tick", { volume: 0.35 });
          onActiveChange?.(clamped);
        }
        setActiveIndex(clamped);
      }
    },
    [activeIndex, loop, onActiveChange, total],
  );

  useEffect(() => {
    if (!autoPlay || hovered || total <= 1) return;
    const timer = window.setInterval(() => {
      goTo(activeIndex + 1);
    }, interval);
    return () => window.clearInterval(timer);
  }, [activeIndex, autoPlay, goTo, hovered, interval, total]);

  if (total === 0) return null;

  const isShowcase = variant === "showcase";

  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center gap-4 select-none",
        className,
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goTo(activeIndex - 1);
        if (e.key === "ArrowRight") goTo(activeIndex + 1);
      }}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Depth Carousel"
    >
      <div
        className={cn(
          "relative flex w-full items-center justify-center overflow-hidden [perspective:1400px]",
          isShowcase ? "h-[380px] sm:h-[440px]" : "h-64",
        )}
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current === null) return;
          const dx = e.clientX - dragStartX.current;
          dragStartX.current = null;
          if (Math.abs(dx) > 36) {
            goTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
          }
        }}
      >
        {items.map((item, index) => {
          let offset = index - activeIndex;
          if (loop) {
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
          }

          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 2;
          const translateX = isShowcase ? offset * 220 : offset * 110;
          const translateZ = isShowcase ? -absOffset * 130 : -absOffset * 90;
          const rotateY = isShowcase ? offset * -10 : offset * -14;
          const scale = isShowcase ? 1 - absOffset * 0.14 : 1 - absOffset * 0.12;
          const opacity = !isVisible
            ? 0
            : isShowcase
            ? Math.max(0.2, 1 - absOffset * 0.38)
            : Math.max(0.25, 1 - absOffset * 0.3);

          return (
            <div
              key={item.id}
              onClick={() => offset !== 0 && goTo(index)}
              aria-hidden={offset !== 0}
              className={cn(
                "absolute border border-border bg-surface shadow-[2px_4px_12px_rgba(0,0,0,0.08)] will-change-transform",
                isShowcase
                  ? "flex h-[340px] w-[84%] flex-col justify-between overflow-hidden rounded-3xl p-5 sm:h-[400px] sm:w-[76%] sm:p-6"
                  : "w-64 rounded-2xl p-5 sm:w-72",
                offset !== 0 ? "cursor-pointer" : "cursor-default",
                !reduced &&
                  "transition-[transform,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              )}
              style={{
                transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                zIndex: 20 - absOffset,
                opacity,
                pointerEvents: isVisible ? "auto" : "none",
              }}
            >
              {isShowcase ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-fg sm:text-base">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="mt-0.5 truncate text-xs text-fg-muted">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                    {item.badge && (
                      <span className="shrink-0 rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  {(item.content || item.image) && (
                    <div className="mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-2xl border border-border bg-canvas/80 p-4">
                      {item.content ?? (
                        <img
                          src={item.image}
                          alt={item.title}
                          draggable={false}
                          className="h-full w-full rounded-xl object-cover"
                        />
                      )}
                    </div>
                  )}
                </>
              ) : (
                <>
                  {item.image && (
                    <div className="relative mb-3 h-32 w-full overflow-hidden rounded-xl border border-border/60 bg-canvas">
                      <img
                        src={item.image}
                        alt={item.title}
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  {item.badge && (
                    <span className="inline-block rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">
                      {item.badge}
                    </span>
                  )}
                  <h3 className="mt-2.5 text-base font-semibold text-fg">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                      {item.subtitle}
                    </p>
                  )}
                  {item.content && <div className="mt-3">{item.content}</div>}
                </>
              )}
            </div>
          );
        })}
      </div>

      {(showControls || showIndicators) && (
        <div className="flex items-center gap-3">
          {showControls && (
            <FluidButton
              size="sm"
              material="clear"
              aria-label="Previous slide"
              onClick={() => goTo(activeIndex - 1)}
              disabled={!loop && activeIndex === 0}
              className="!rounded-full !h-8 !w-8 !p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </FluidButton>
          )}

          {showIndicators && (
            <div className="flex items-center gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    idx === activeIndex
                      ? "w-5 bg-fg"
                      : "w-1.5 bg-fg-subtle/40 hover:bg-fg-subtle",
                  )}
                />
              ))}
            </div>
          )}

          {showControls && (
            <FluidButton
              size="sm"
              material="clear"
              aria-label="Next slide"
              onClick={() => goTo(activeIndex + 1)}
              disabled={!loop && activeIndex === total - 1}
              className="!rounded-full !h-8 !w-8 !p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </FluidButton>
          )}
        </div>
      )}
    </div>
  );
}

export default DepthCarousel;
