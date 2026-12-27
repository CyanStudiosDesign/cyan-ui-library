"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Box, Check, Copy, Sparkles, Terminal } from "lucide-react";
import { Transition } from "@/lib/animate";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

export interface CommandTabItem {
  value: string;
  label: string;
  icon?: ReactNode;
  command: string;
  output?: readonly string[];
  disabled?: boolean;
}

export interface CommandTabsProps {
  /** Tab items with command and optional status output lines. */
  items?: readonly CommandTabItem[];
  /** Controlled active tab value. */
  value?: string;
  /** Initial active tab value when uncontrolled. */
  defaultValue?: string;
  /** Called when the active tab changes. */
  onValueChange?: (value: string, item: CommandTabItem) => void;
  /** Preview the spring pill on hover before clicking (default false). */
  hoverPreview?: boolean;
  /** Spring smoothness from 0 to 1 (default 0.5). */
  smoothness?: number;
  /** Corner radius in px for the squary tab indicator (default 12). */
  tabRadius?: number;
  /** Prompt prefix shown before the command (default "$"). */
  prompt?: string;
  /** Show tab bar above the command panel (default true). */
  showTabs?: boolean;
  /** Show copy button inside the command panel (default true). */
  showCopy?: boolean;
  /** Sound volume for tab switch and copy feedback (0..1). */
  volume?: number;
  className?: string;
}

export const DEFAULT_COMMAND_TABS: CommandTabItem[] = [
  {
    value: "terminal",
    label: "Terminal",
    icon: <Terminal className="size-4 text-fg-muted" />,
    command: "npx cyan-ui-library@latest add picker",
    output: ["Checked registry", "Created components/blocks/picker/Picker.tsx"],
  },
  {
    value: "claude",
    label: "Claude Code",
    icon: <Sparkles className="size-4 text-orange-400" />,
    command: "claude mcp add cyan-ui -- npx cyan-ui-library@latest mcp",
    output: ["Connected MCP server", "Ready for component scaffolding"],
  },
  {
    value: "cursor",
    label: "Cursor",
    icon: <Box className="size-4 text-fg-muted" />,
    command: "npx cyan-ui-library@latest init --client cursor",
    output: ["Updated .cursor/mcp.json", "Synced 70 component definitions"],
  },
  {
    value: "codex",
    label: "Codex",
    icon: <Terminal className="size-4 text-sky-400" />,
    command: "codex mcp add cyan-ui npx cyan-ui-library@latest mcp",
    output: ["Registered cyan-ui toolset", "Verified registry schema"],
  },
];

export function CommandTabs({
  items = DEFAULT_COMMAND_TABS,
  value,
  defaultValue,
  onValueChange,
  hoverPreview = false,
  smoothness = 0.5,
  tabRadius = 12,
  prompt = "$",
  showTabs = true,
  showCopy = true,
  volume,
  className,
}: CommandTabsProps) {
  const baseId = useId();
  const [internalValue, setInternalValue] = useState(
    () => defaultValue ?? items.find((i) => !i.disabled)?.value ?? items[0]?.value,
  );
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const [copied, setCopied] = useState(false);

  const selected =
    value ?? internalValue ?? items.find((i) => !i.disabled)?.value;
  const canPreview = (id: string | undefined) =>
    items.some((item) => item.value === id && !item.disabled);
  const target =
    (hoverPreview && canPreview(hovered) ? hovered : undefined) ??
    (canPreview(focused) ? focused : undefined) ??
    selected;

  const activeItem =
    items.find((item) => item.value === selected) ?? items[0];

  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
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
      track.querySelectorAll<HTMLElement>("[data-cmd-tab]"),
    );
    const activeEl = buttons.find((el) => el.dataset.cmdTab === target);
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
      const stretch = Math.min(Math.abs(state.xSpeed) * 0.032, state.width * 0.14);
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
          elapsed / steps,
        );
        const w = stepWavySpring(
          state.width,
          state.widthSpeed,
          width,
          frequency,
          0.73,
          elapsed / steps,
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
    buttons.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [target, smoothness, reduced, items]);

  async function handleCopy() {
    if (!activeItem) return;
    try {
      await navigator.clipboard.writeText(activeItem.command);
      setCopied(true);
      playSound("click", { volume });
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard errors
    }
  }

  function selectTab(item: CommandTabItem) {
    if (item.disabled || item.value === selected) return;
    if (value === undefined) {
      setInternalValue(item.value);
    }
    setCopied(false);
    playSound("tick", { volume });
    onValueChange?.(item.value, item);
  }

  return (
    <div
      className={cn(
        "w-full max-w-2xl rounded-2xl bg-surface p-2 text-fg",
        className,
      )}
    >
      {/* Squary Wavy Tab Bar */}
      {showTabs && (
        <div
          ref={trackRef}
          role="tablist"
          aria-label="Command targets"
          onMouseLeave={() => setHovered(undefined)}
          className="relative flex flex-wrap items-center gap-1 pb-2"
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            hidden
            style={{ borderRadius: tabRadius }}
            className="pointer-events-none absolute top-0 bottom-2 left-0 bg-canvas shadow-sm"
          />

          {items.map((item) => {
            const isSelected = item.value === selected;
            const isTargeted = item.value === target;

            return (
              <button
                key={item.value}
                id={`${baseId}-tab-${item.value}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                disabled={item.disabled}
                data-cmd-tab={item.value}
                onClick={() => selectTab(item)}
                onMouseEnter={() => {
                  if (!item.disabled) setHovered(item.value);
                }}
                onFocus={() => setFocused(item.value)}
                onBlur={() => setFocused(undefined)}
                style={{ borderRadius: tabRadius }}
                className={cn(
                  "focus-ring-visible relative z-10 inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                  isTargeted || isSelected
                    ? "text-fg"
                    : "text-fg-muted hover:text-fg",
                  item.disabled && "cursor-not-allowed opacity-45",
                )}
              >
                {item.icon && (
                  <span className="flex shrink-0 items-center">{item.icon}</span>
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Command & Output Panel */}
      {activeItem && (
        <div
          id={`${baseId}-panel`}
          role={showTabs ? "tabpanel" : undefined}
          aria-labelledby={showTabs ? `${baseId}-tab-${activeItem.value}` : undefined}
          className="rounded-xl bg-canvas px-4 py-3.5"
        >
          <Transition
            key={activeItem.value}
            show
            type={["fade", "slideUp"]}
            duration={160}
            distance={4}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5 overflow-x-auto font-mono text-sm">
                <span className="select-none text-fg-subtle">{prompt}</span>
                <code className="whitespace-nowrap text-fg">
                  {activeItem.command}
                </code>
              </div>

              {showCopy && (
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={copied ? "Copied command" : "Copy command"}
                  className="focus-ring-visible inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
                >
                  {copied ? (
                    <Check className="size-3.5 text-success" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              )}
            </div>

            {activeItem.output && activeItem.output.length > 0 && (
              <div className="mt-3 flex flex-col gap-1.5 pt-3 font-mono text-xs text-fg-muted">
                {activeItem.output.map((line) => (
                  <div key={line} className="flex items-center gap-2">
                    <Check
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-success"
                    />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            )}
          </Transition>
        </div>
      )}
    </div>
  );
}

export default CommandTabs;
