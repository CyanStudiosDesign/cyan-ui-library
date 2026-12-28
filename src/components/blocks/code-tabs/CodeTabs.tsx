"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, ChevronLeft, ChevronRight, Copy } from "lucide-react";
import {
  CodeBlock,
  type CodeLanguage,
} from "@/components/blocks/code-block";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

export interface CodeTabItem {
  value: string;
  label: string;
  icon?: ReactNode;
  filename?: string;
  language?: CodeLanguage;
  code: string;
  preview?: ReactNode;
  disabled?: boolean;
}

export interface CodeTabsProps {
  items: readonly CodeTabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, item: CodeTabItem) => void;
  hoverPreview?: boolean;
  smoothness?: number;
  tabRadius?: number;
  className?: string;
}

export function CodeTabs({
  items,
  value,
  defaultValue,
  onValueChange,
  hoverPreview = false,
  smoothness = 0.5,
  tabRadius = 10,
  className,
}: CodeTabsProps) {
  const baseId = useId();
  const firstEnabled =
    items.find((i) => !i.disabled)?.value ?? items[0]?.value ?? "";
  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? firstEnabled
  );
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const [copied, setCopied] = useState(false);

  const activeValue = value ?? internalValue ?? firstEnabled;
  const canPreview = (id: string | undefined) =>
    items.some((item) => item.value === id && !item.disabled);
  const target =
    (hoverPreview && canPreview(hovered) ? hovered : undefined) ??
    (canPreview(focused) ? focused : undefined) ??
    activeValue;

  const activeIndex = Math.max(
    0,
    items.findIndex((i) => i.value === activeValue)
  );
  const activeItem = items[activeIndex] ?? items[0];

  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const bodyOuterRef = useRef<HTMLDivElement>(null);
  const bodyInnerRef = useRef<HTMLDivElement>(null);
  const [bodyHeight, setBodyHeight] = useState<number>();
  const motion = useRef({
    left: 0,
    width: 0,
    xSpeed: 0,
    widthSpeed: 0,
    ready: false,
  });
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;
    if (!track || !pill) return;

    const buttons = Array.from(
      track.querySelectorAll<HTMLElement>("[data-code-tab]")
    );
    const activeEl = buttons.find((el) => el.dataset.codeTab === target);
    const state = motion.current;
    let frame = 0;
    let last = 0;
    let left = 0;
    let width = 0;
    const frequency = 23 - 10 * clamp(smoothness);

    if (!activeEl) {
      state.ready = false;
      pill.hidden = true;
      return;
    }

    function paint() {
      if (!pill) return;
      const stretch = Math.min(
        Math.abs(state.xSpeed) * 0.032,
        state.width * 0.14
      );
      pill.style.width = `${state.width + stretch}px`;
      pill.style.transform = `translateX(${state.left - stretch / 2}px) scaleY(${
        1 - (stretch / Math.max(1, state.width)) * 0.55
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
          elapsed / steps
        );
        const w = stepWavySpring(
          state.width,
          state.widthSpeed,
          width,
          frequency,
          0.73,
          elapsed / steps
        );
        state.left = x.value;
        state.xSpeed = x.velocity;
        state.width = w.value;
        state.widthSpeed = w.velocity;
      }
      paint();
      const settled =
        Math.abs(left - state.left) < 0.25 &&
        Math.abs(width - state.width) < 0.25 &&
        Math.abs(state.xSpeed) < 0.5 &&
        Math.abs(state.widthSpeed) < 0.5;
      if (!settled) {
        frame = requestAnimationFrame(tick);
      } else {
        state.left = left;
        state.width = width;
        state.xSpeed = 0;
        state.widthSpeed = 0;
        paint();
        frame = 0;
      }
    }

    function measure() {
      if (!track || !pill || !activeEl) return;
      left = activeEl.offsetLeft;
      width = activeEl.offsetWidth;
      pill.hidden = false;
      if (reduced || !state.ready) {
        state.left = left;
        state.width = width;
        state.xSpeed = 0;
        state.widthSpeed = 0;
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
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [target, smoothness, reduced, items]);

  useLayoutEffect(() => {
    const inner = bodyInnerRef.current;
    if (!inner) return;
    const update = () => setBodyHeight(inner.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [activeItem.value]);

  function selectTab(item: CodeTabItem) {
    if (item.disabled) return;
    playSound("tick", { volume: 0.35 });
    if (value === undefined) setInternalValue(item.value);
    onValueChange?.(item.value, item);
  }

  function step(delta: -1 | 1) {
    if (!items.length) return;
    const nextIdx = (activeIndex + delta + items.length) % items.length;
    const next = items[nextIdx];
    if (next && !next.disabled) selectTab(next);
  }

  async function handleCopy() {
    if (!activeItem) return;
    try {
      await navigator.clipboard.writeText(activeItem.code);
      playSound("select");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  }

  if (!activeItem) return null;

  return (
    <div className={cn("w-full text-left", className)}>
      {/* Top Tab Bar with Wavy Fluid Pill */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          ref={trackRef}
          role="tablist"
          aria-label="Code examples"
          className="relative inline-flex flex-wrap items-center gap-1"
          onMouseLeave={() => setHovered(undefined)}
        >
          <span
            ref={pillRef}
            hidden
            aria-hidden="true"
            style={{ borderRadius: tabRadius }}
            className="pointer-events-none absolute inset-y-0 left-0 border border-zinc-700 bg-zinc-900"
          />
          {items.map((item) => {
            const isActive = item.value === activeItem.value;
            return (
              <button
                key={item.value}
                id={`${baseId}-${item.value}`}
                data-code-tab={item.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                disabled={item.disabled}
                onMouseEnter={() => setHovered(item.value)}
                onFocus={() => setFocused(item.value)}
                onBlur={() => setFocused(undefined)}
                onClick={() => selectTab(item)}
                style={{ borderRadius: tabRadius }}
                className={cn(
                  "relative z-10 inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                  isActive ? "text-white" : "text-fg-muted hover:text-fg",
                  item.disabled && "opacity-40 cursor-not-allowed"
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-1 sm:flex">
          <button
            type="button"
            aria-label="Previous example"
            onClick={() => step(-1)}
            className="flex size-8 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next example"
            onClick={() => step(1)}
            className="flex size-8 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Dark Code + Optional Preview Panel (smooth height transition) */}
      <div
        ref={bodyOuterRef}
        style={{ height: bodyHeight !== undefined ? `${bodyHeight}px` : undefined }}
        className="overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      >
        <div
          ref={bodyInnerRef}
          className={cn(
            "grid items-stretch gap-4",
            activeItem.preview ? "lg:grid-cols-3" : "grid-cols-1"
          )}
        >
          <div
            className={cn(
              "min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-[#0a0a0c] text-zinc-100",
              activeItem.preview && "lg:col-span-2"
            )}
          >
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-rose-500/90" />
                  <span className="size-2.5 rounded-full bg-amber-400/90" />
                  <span className="size-2.5 rounded-full bg-emerald-400/90" />
                </div>
                {activeItem.filename ? (
                  <span className="font-mono text-xs text-zinc-400">
                    {activeItem.filename}
                  </span>
                ) : null}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy code"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div
              data-theme="dark"
              className="dark overflow-x-auto p-1 [&_pre]:!whitespace-pre-wrap [&_pre]:!break-words"
            >
              <CodeBlock
                code={activeItem.code}
                language={activeItem.language ?? "typescript"}
                showHeader={false}
                className="!rounded-none !border-0 !bg-transparent"
              />
            </div>
          </div>

          {activeItem.preview ? (
            <div data-theme="dark" className="dark min-w-0">
              {activeItem.preview}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default CodeTabs;
