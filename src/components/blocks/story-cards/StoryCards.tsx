"use client";

import React, { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export interface StoryCardItem {
  id: string;
  title: string;
  badge?: string;
  href?: string;
  content: ReactNode;
}

export interface StoryCardsProps {
  items: readonly StoryCardItem[];
  heading?: string;
  duration?: number;
  autoPlay?: boolean;
  pauseOnHover?: boolean;
  onSelect?: (item: StoryCardItem) => void;
  className?: string;
}

export function StoryCards({
  items,
  heading,
  duration = 4000,
  autoPlay = true,
  pauseOnHover = true,
  onSelect,
  className,
}: StoryCardsProps) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const startRef = useRef<number>(performance.now());

  const safeIndex = items.length ? index % items.length : 0;
  const active = items[safeIndex];

  useEffect(() => {
    startRef.current = performance.now();
    setProgress(0);
  }, [safeIndex, duration]);

  useEffect(() => {
    if (!autoPlay || reduced || paused || items.length <= 1) return;

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed >= duration) {
        startRef.current = now;
        setProgress(0);
        setIndex((i) => (i + 1) % items.length);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoPlay, duration, items.length, paused, reduced, safeIndex]);

  if (!active) return null;

  const body = (
    <>
      <div className="flex h-[170px] w-full items-center justify-center overflow-hidden rounded-xl bg-surface/60 p-2">
        {active.content}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-sm font-medium text-fg">
            {active.title}
          </span>
          {active.badge && (
            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-medium text-sky-400">
              {active.badge}
            </span>
          )}
        </div>
        <ArrowRight className="size-3.5 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:text-fg" />
      </div>
    </>
  );

  return (
    <div
      className={cn("flex w-full flex-col justify-between select-none", className)}
      onMouseEnter={() => {
        if (pauseOnHover) setPaused(true);
      }}
      onMouseLeave={() => {
        if (pauseOnHover) setPaused(false);
      }}
    >
      {heading && (
        <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-fg-subtle">
          {heading}
        </div>
      )}

      {active.href ? (
        <a
          href={active.href}
          onClick={(e) => {
            if (onSelect) {
              e.preventDefault();
              onSelect(active);
            }
          }}
          className="group flex flex-1 flex-col justify-between"
        >
          {body}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onSelect?.(active)}
          className="group flex flex-1 flex-col justify-between text-left focus:outline-none cursor-pointer"
        >
          {body}
        </button>
      )}

      {items.length > 1 && (
        <div
          className="mt-3 grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
        >
          {items.map((item, idx) => {
            const pct =
              idx < safeIndex ? 100 : idx === safeIndex ? progress : 0;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.title}`}
                onClick={() => {
                  playSound("tick", { volume: 0.3 });
                  startRef.current = performance.now();
                  setIndex(idx);
                  setProgress(0);
                }}
                className="h-[2px] overflow-hidden rounded-full bg-border cursor-pointer"
              >
                <div
                  className="h-full rounded-full bg-fg"
                  style={{ width: `${pct}%` }}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default StoryCards;
