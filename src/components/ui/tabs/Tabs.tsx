"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

type TabsOrientation = "horizontal" | "vertical";
type TabsActivationMode = "automatic" | "manual";

type TabsContextValue = {
  value: string;
  setValue: (value: string) => void;
  baseId: string;
  orientation: TabsOrientation;
  activationMode: TabsActivationMode;
  direction: 1 | -1;
  registerTab: (value: string) => void;
  hasInteracted: boolean;
};

const TabsContext = createContext<TabsContextValue | null>(null);

export type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
  activationMode?: TabsActivationMode;
  children: ReactNode;
};

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  activationMode = "automatic",
  className,
  children,
  ...props
}: TabsProps) {
  const baseId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const selectedValue = value ?? internalValue;
  const tabOrderRef = useRef<string[]>([]);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hasInteracted, setHasInteracted] = useState(false);

  const registerTab = useCallback((tabValue: string) => {
    if (!tabOrderRef.current.includes(tabValue)) {
      tabOrderRef.current.push(tabValue);
    }
  }, []);

  const context = useMemo<TabsContextValue>(
    () => ({
      value: selectedValue,
      setValue: (nextValue) => {
        if (nextValue !== selectedValue) {
          const prevIdx = tabOrderRef.current.indexOf(selectedValue);
          const nextIdx = tabOrderRef.current.indexOf(nextValue);
          if (prevIdx !== -1 && nextIdx !== -1) {
            setDirection(nextIdx >= prevIdx ? 1 : -1);
          }
          setHasInteracted(true);
          playSound("tick", { volume: 0.45 });
        }
        if (value === undefined) {
          setInternalValue(nextValue);
        }

        onValueChange?.(nextValue);
      },
      baseId,
      orientation,
      activationMode,
      direction,
      registerTab,
      hasInteracted,
    }),
    [
      activationMode,
      baseId,
      direction,
      hasInteracted,
      onValueChange,
      orientation,
      registerTab,
      selectedValue,
      value,
    ],
  );

  return (
    <TabsContext.Provider value={context}>
      <div
        className={cn(
          "relative flex w-full flex-col gap-3 overflow-x-hidden text-fg",
          orientation === "vertical" && "sm:flex-row",
          className,
        )}
        data-orientation={orientation}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export type TabsListProps = HTMLAttributes<HTMLDivElement>;

export function TabsList({ className, onKeyDown, children, ...props }: TabsListProps) {
  const context = useTabsContext("TabsList");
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

    const triggers = Array.from(
      track.querySelectorAll<HTMLElement>('[role="tab"]'),
    );
    const active = triggers.find((el) => el.dataset.tabValue === context.value);
    const state = motion.current;
    let frame = 0;
    let last = 0;
    let left = 0;
    let top = 0;
    let width = 0;
    let height = 0;
    const frequency = 16;

    if (!active) {
      state.ready = false;
      pill.hidden = true;
      return;
    }

    function paint() {
      if (!pill) return;
      const stretch = Math.min(
        Math.abs(state.xSpeed) * 0.032,
        state.width * 0.22,
      );
      pill.style.width = `${state.width + stretch}px`;
      pill.style.height = "2px";
      pill.style.transform = `translate3d(${state.left - stretch / 2}px, ${state.top}px, 0)`;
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
          0.42,
          elapsed / steps,
        );
        const y = stepWavySpring(
          state.top,
          state.ySpeed,
          top,
          frequency,
          0.65,
          elapsed / steps,
        );
        const w = stepWavySpring(
          state.width,
          state.wSpeed,
          width,
          frequency,
          0.48,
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
      const trackRect = track.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      left = activeRect.left - trackRect.left;
      top = activeRect.bottom - trackRect.top - 2;
      width = activeRect.width;
      height = 2;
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
    triggers.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [context.value, reduced]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]:not(:disabled)',
      ),
    );
    const currentIndex = tabs.findIndex((tab) => tab === document.activeElement);
    if (currentIndex === -1) return;

    const isHorizontal = context.orientation === "horizontal";
    let nextIndex = -1;

    if (event.key === (isHorizontal ? "ArrowRight" : "ArrowDown")) {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === (isHorizontal ? "ArrowLeft" : "ArrowUp")) {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === -1) return;

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    nextTab?.focus();
    if (context.activationMode === "automatic") {
      nextTab?.click();
    }
  }

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-orientation={context.orientation}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative isolate inline-flex w-fit max-w-full flex-wrap items-center gap-2",
        context.orientation === "vertical" &&
          "sm:flex-col sm:items-stretch",
        className,
      )}
      {...props}
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        hidden
        className="pointer-events-none absolute top-0 left-0 h-[2px] rounded-full bg-fg"
      />
      {children}
    </div>
  );
}

export type TabsTriggerProps = HTMLAttributes<HTMLButtonElement> & {
  value: string;
  disabled?: boolean;
};

export function TabsTrigger({
  value,
  className,
  onClick,
  onKeyDown,
  disabled,
  ...props
}: TabsTriggerProps) {
  const context = useTabsContext("TabsTrigger");
  const selected = context.value === value;

  useEffect(() => {
    context.registerTab(value);
  }, [context, value]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || context.activationMode === "automatic") {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      context.setValue(value);
    }
  }

  return (
    <button
      type="button"
      role="tab"
      data-tab-value={value}
      id={getTriggerId(context.baseId, value)}
      aria-controls={getContentId(context.baseId, value)}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      className={cn(
        "focus-ring-visible relative z-10 inline-flex h-9 items-center justify-center whitespace-nowrap rounded-radius px-3 text-sm font-medium leading-none transition-colors duration-150 disabled:pointer-events-none disabled:text-fg-subtle",
        selected ? "text-fg" : "text-fg-muted hover:text-fg",
        context.orientation === "vertical" && "sm:w-full sm:justify-start",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          context.setValue(value);
        }
      }}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

export type TabsContentProps = HTMLAttributes<HTMLDivElement> & {
  value: string;
  forceMount?: boolean;
};

export function TabsContent({
  value,
  forceMount = false,
  className,
  children,
  ...props
}: TabsContentProps) {
  const context = useTabsContext("TabsContent");
  const selected = context.value === value;
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const wasSelectedRef = useRef(selected);
  const lastTopRef = useRef(0);
  const [exiting, setExiting] = useState(false);
  const [slideStyle, setSlideStyle] = useState<{
    transform: string;
    opacity: number;
    transition: string;
  }>({
    transform: "translate3d(0, 0, 0)",
    opacity: 1,
    transition: "none",
  });

  useLayoutEffect(() => {
    if (selected && panelRef.current) {
      lastTopRef.current = panelRef.current.offsetTop;
    }
  });

  useLayoutEffect(() => {
    const prevSelected = wasSelectedRef.current;
    wasSelectedRef.current = selected;

    if (reduced) {
      setExiting(false);
      setSlideStyle({
        transform: "translate3d(0, 0, 0)",
        opacity: selected ? 1 : 0,
        transition: "none",
      });
      return;
    }

    let rafId = 0;
    let timerId = 0;

    if (selected && !prevSelected && context.hasInteracted) {
      setExiting(false);
      const startX = context.direction === 1 ? "100%" : "-100%";
      setSlideStyle({
        transform: `translate3d(${startX}, 0, 0)`,
        opacity: 0.4,
        transition: "none",
      });
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => {
          setSlideStyle({
            transform: "translate3d(0, 0, 0)",
            opacity: 1,
            transition:
              "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
          });
        });
      });
    } else if (!selected && prevSelected) {
      setExiting(true);
      const endX = context.direction === 1 ? "-100%" : "100%";
      setSlideStyle({
        transform: "translate3d(0, 0, 0)",
        opacity: 1,
        transition: "none",
      });
      rafId = requestAnimationFrame(() => {
        rafId = requestAnimationFrame(() => {
          setSlideStyle({
            transform: `translate3d(${endX}, 0, 0)`,
            opacity: 0,
            transition:
              "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease",
          });
        });
      });
      timerId = window.setTimeout(() => {
        setExiting(false);
      }, 290);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [selected, context.direction, context.hasInteracted, reduced]);

  if (!forceMount && !selected && !exiting) {
    return null;
  }

  return (
    <div
      ref={panelRef}
      role="tabpanel"
      id={getContentId(context.baseId, value)}
      aria-labelledby={getTriggerId(context.baseId, value)}
      hidden={forceMount && !selected && !exiting}
      tabIndex={selected ? 0 : -1}
      style={
        exiting
          ? {
              position: "absolute",
              top: lastTopRef.current,
              left: 0,
              right: 0,
              pointerEvents: "none",
              ...slideStyle,
            }
          : slideStyle
      }
      className={cn(
        "focus-ring-visible min-w-0 flex-1 rounded-radius border border-border bg-surface p-4 text-sm leading-normal text-fg-muted shadow-sm will-change-transform",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function useTabsContext(component: string) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error(`${component} must be used inside Tabs`);
  }

  return context;
}

function getTriggerId(baseId: string, value: string) {
  return `${baseId}-${sanitizeValue(value)}-trigger`;
}

function getContentId(baseId: string, value: string) {
  return `${baseId}-${sanitizeValue(value)}-content`;
}

function sanitizeValue(value: string) {
  return value.replace(/[^a-zA-Z0-9_-]/g, "-");
}
