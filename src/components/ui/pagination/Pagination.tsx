"use client";

import { useLayoutEffect, useRef } from "react";
import PaginationPrevious from "./PaginationPrevious";
import PaginationNext from "./PaginationNext";
import { Transition } from "@/lib/animate";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  boundaryCount?: number;
  smoothness?: number;
  volume?: number;
  className?: string;
  ariaLabel?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  boundaryCount = 1,
  smoothness = 0.45,
  volume,
  className,
  ariaLabel = "Pagination",
}: PaginationProps) {
  const safeTotalPages = Math.max(1, totalPages);
  const safeCurrentPage = clampPage(currentPage, safeTotalPages);
  const items = getPaginationItems({
    currentPage: safeCurrentPage,
    totalPages: safeTotalPages,
    siblingCount,
    boundaryCount,
  });

  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const prevRectsRef = useRef<Map<string, DOMRect>>(new Map());
  const motion = useRef({
    left: 0,
    width: 0,
    height: 0,
    xSpeed: 0,
    wSpeed: 0,
    ready: false,
  });
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const nodes = Array.from(
      track.querySelectorAll<HTMLElement>("[data-flip-key]"),
    );
    const nextRects = new Map<string, DOMRect>();
    const animTargets: Array<{ el: HTMLElement; dx: number }> = [];

    for (const el of nodes) {
      const key = el.dataset.flipKey;
      if (!key) continue;
      const rect = el.getBoundingClientRect();
      nextRects.set(key, rect);
      const prev = prevRectsRef.current.get(key);
      if (prev) {
        const dx = prev.left - rect.left;
        if (Math.abs(dx) > 0.5) {
          animTargets.push({ el, dx });
        }
      }
    }

    prevRectsRef.current = nextRects;

    if (reduced || animTargets.length === 0) return;

    for (const { el, dx } of animTargets) {
      el.style.transition = "none";
      el.style.transform = `translate3d(${dx}px, 0, 0)`;
    }

    void track.offsetWidth;

    for (const { el } of animTargets) {
      el.style.transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "translate3d(0, 0, 0)";
    }
  }, [items, reduced]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;
    if (!track || !pill) return;

    const buttons = Array.from(
      track.querySelectorAll<HTMLElement>("[data-page-item]"),
    );
    const active = buttons.find(
      (el) => Number(el.dataset.pageItem) === safeCurrentPage,
    );
    const state = motion.current;
    let frame = 0;
    let last = 0;
    let left = 0;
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
      pill.style.transform = `translate3d(${state.left - stretch / 2}px, 0, 0) scaleY(${
        1 - (stretch / Math.max(1, state.width)) * 0.6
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
        state.width = w.value;
        state.wSpeed = w.velocity;
      }
      paint();
      const settled =
        Math.abs(left - state.left) < 0.25 &&
        Math.abs(width - state.width) < 0.25 &&
        Math.abs(state.xSpeed) < 0.5 &&
        Math.abs(state.wSpeed) < 0.5;
      if (!settled) {
        frame = requestAnimationFrame(tick);
      } else {
        state.left = left;
        state.width = width;
        state.xSpeed = 0;
        state.wSpeed = 0;
        paint();
        frame = 0;
      }
    }

    function measure() {
      if (!track || !pill || !active) return;
      const wrapper = active.closest<HTMLElement>("[data-flip-key]") ?? active;
      left = wrapper.offsetLeft;
      width = wrapper.offsetWidth;
      height = wrapper.offsetHeight;
      pill.hidden = false;
      if (reduced || !state.ready) {
        state.left = left;
        state.width = width;
        state.height = height;
        state.xSpeed = 0;
        state.wSpeed = 0;
        state.ready = true;
        paint();
        return;
      }
      if (Math.abs(left - state.left) < 4) {
        state.left = left;
        state.width = width;
        state.height = height;
        paint();
        pill.animate(
          [
            { transform: `translate3d(${left}px, 0, 0) scale(1, 1)` },
            { transform: `translate3d(${left}px, 0, 0) scale(1.14, 0.86)` },
            { transform: `translate3d(${left}px, 0, 0) scale(0.95, 1.05)` },
            { transform: `translate3d(${left}px, 0, 0) scale(1, 1)` },
          ],
          { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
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
  }, [safeCurrentPage, smoothness, reduced, items]);

  const goToPage = (page: number) => {
    const nextPage = clampPage(page, safeTotalPages);
    if (nextPage !== safeCurrentPage) {
      playSound("tick", { volume });
      onPageChange(nextPage);
    }
  };

  return (
    <nav aria-label={ariaLabel} className={cn("flex items-center gap-1", className)}>
      <PaginationPrevious
        disabled={safeCurrentPage === 1}
        onClick={() => goToPage(safeCurrentPage - 1)}
      />

      <div ref={trackRef} className="relative flex items-center gap-1 isolate">
        <span
          ref={pillRef}
          aria-hidden="true"
          hidden
          className="pointer-events-none absolute top-0 left-0 rounded-radius bg-primary"
        />

        {items.map((item, index) =>
          item === "ellipsis" ? (
            <div key={`ellipsis-${index}`} data-flip-key={`ellipsis-${index}`}>
              <Transition
                show
                type={["fade", "scale"]}
                duration={200}
                scale={0.75}
                initialState
              >
                <span
                  aria-hidden="true"
                  className="relative z-10 flex h-9 min-w-9 items-center justify-center text-sm text-fg-muted"
                >
                  ...
                </span>
              </Transition>
            </div>
          ) : (
            <div key={item} data-flip-key={`page-${item}`}>
              <Transition
                show
                type={["fade", "scale"]}
                duration={200}
                scale={0.85}
                initialState
              >
                <button
                  type="button"
                  data-page-item={item}
                  aria-label={`Page ${item}`}
                  aria-current={safeCurrentPage === item ? "page" : undefined}
                  onClick={() => goToPage(item)}
                  className={cn(
                    "focus-ring-visible relative z-10 flex h-9 min-w-9 items-center justify-center rounded-radius px-2 text-sm font-medium transition-colors duration-150",
                    safeCurrentPage === item
                      ? "text-primary-fg"
                      : "text-fg-muted hover:text-fg",
                  )}
                >
                  {item}
                </button>
              </Transition>
            </div>
          ),
        )}
      </div>

      <PaginationNext
        disabled={safeCurrentPage === safeTotalPages}
        onClick={() => goToPage(safeCurrentPage + 1)}
      />
    </nav>
  );
}

type PaginationItem = number | "ellipsis";

function getPaginationItems({
  currentPage,
  totalPages,
  siblingCount,
  boundaryCount,
}: {
  currentPage: number;
  totalPages: number;
  siblingCount: number;
  boundaryCount: number;
}): PaginationItem[] {
  const totalVisible = boundaryCount * 2 + siblingCount * 2 + 3;

  if (totalPages <= totalVisible) {
    return range(1, totalPages);
  }

  const startPages = range(1, boundaryCount);
  const endPages = range(totalPages - boundaryCount + 1, totalPages);
  const siblingStart = Math.max(
    Math.min(
      currentPage - siblingCount,
      totalPages - boundaryCount - siblingCount * 2 - 1,
    ),
    boundaryCount + 2,
  );
  const siblingEnd = Math.min(
    Math.max(currentPage + siblingCount, boundaryCount + siblingCount * 2 + 2),
    totalPages - boundaryCount - 1,
  );

  return [
    ...startPages,
    ...(siblingStart > boundaryCount + 2
      ? ["ellipsis" as const]
      : range(boundaryCount + 1, siblingStart - 1)),
    ...range(siblingStart, siblingEnd),
    ...(siblingEnd < totalPages - boundaryCount - 1
      ? ["ellipsis" as const]
      : range(siblingEnd + 1, totalPages - boundaryCount)),
    ...endPages,
  ];
}

function range(start: number, end: number) {
  if (end < start) return [];
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function clampPage(page: number, totalPages: number) {
  return Math.min(Math.max(page, 1), totalPages);
}
