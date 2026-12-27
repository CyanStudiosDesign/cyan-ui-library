"use client";

import {
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactElement, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

type TooltipPosition = "top" | "bottom" | "left" | "right";
type TooltipDuration = 75 | 100 | 150 | 200 | 300 | 500;

type ActiveTooltipTarget = {
  id: string;
  text: string;
  position: TooltipPosition;
  el: HTMLElement;
};

type TooltipGroupContextValue = {
  activate: (target: ActiveTooltipTarget) => void;
  deactivate: (id: string) => void;
};

const TooltipGroupContext = createContext<TooltipGroupContextValue | null>(null);

export type TooltipGroupProps = {
  children: ReactNode;
  position?: TooltipPosition;
  sway?: boolean;
  gap?: number;
  className?: string;
};

export function TooltipGroup({
  children,
  position: groupPosition,
  sway: enableSway = true,
  gap = 10,
  className,
}: TooltipGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<ActiveTooltipTarget | null>(null);
  const [visible, setVisible] = useState(false);
  const leaveTimerRef = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const motion = useRef({
    x: 0,
    y: 0,
    w: 0,
    vx: 0,
    vy: 0,
    vw: 0,
    ready: false,
  });

  const activate = useCallback((target: ActiveTooltipTarget) => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setActive(target);
    setVisible(true);
  }, []);

  const deactivate = useCallback((id?: string) => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setActive((current) => {
      if (!id || current?.id === id) {
        setVisible(false);
      }
      return current;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const bubble = bubbleRef.current;
    if (!container || !bubble) return;

    if (!active || !visible) {
      if (motion.current.ready) {
        bubble.style.transform = `translate3d(${motion.current.x}px, ${motion.current.y}px, 0) scale(0.88)`;
      }
      motion.current.ready = false;
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const targetRect = active.el.getBoundingClientRect();
    const bw = bubble.offsetWidth;
    const bh = bubble.offsetHeight;
    const pos = groupPosition ?? active.position;

    let tx = 0;
    let ty = 0;
    if (pos === "top") {
      tx = targetRect.left - containerRect.left + targetRect.width / 2 - bw / 2;
      ty = targetRect.top - containerRect.top - bh - gap;
    } else if (pos === "bottom") {
      tx = targetRect.left - containerRect.left + targetRect.width / 2 - bw / 2;
      ty = targetRect.bottom - containerRect.top + gap;
    } else if (pos === "left") {
      tx = targetRect.left - containerRect.left - bw - gap;
      ty = targetRect.top - containerRect.top + targetRect.height / 2 - bh / 2;
    } else {
      tx = targetRect.right - containerRect.left + gap;
      ty = targetRect.top - containerRect.top + targetRect.height / 2 - bh / 2;
    }

    const state = motion.current;
    if (reduced || !state.ready) {
      state.x = tx;
      state.y = ty;
      state.w = bw;
      state.vx = 0;
      state.vy = 0;
      state.vw = 0;
      state.ready = true;
      bubble.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      return;
    }

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = clamp((now - last) / 1000, 0, 0.05);
      const steps = Math.max(1, Math.ceil(elapsed / 0.006));
      last = now;
      for (let i = 0; i < steps; i++) {
        const nx = stepWavySpring(state.x, state.vx, tx, 18, 0.56, elapsed / steps);
        const ny = stepWavySpring(state.y, state.vy, ty, 18, 0.62, elapsed / steps);
        state.x = nx.value;
        state.vx = nx.velocity;
        state.y = ny.value;
        state.vy = ny.velocity;
      }
      const sway = enableSway ? clamp(state.vx * 0.016, -7, 7) : 0;
      bubble.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) rotate(${sway}deg)`;

      const settled =
        Math.abs(tx - state.x) < 0.25 &&
        Math.abs(ty - state.y) < 0.25 &&
        Math.abs(state.vx) < 0.5 &&
        Math.abs(state.vy) < 0.5;
      if (!settled) {
        frame = requestAnimationFrame(tick);
      } else {
        state.x = tx;
        state.y = ty;
        state.vx = 0;
        state.vy = 0;
        bubble.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(0deg)`;
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, visible, reduced, groupPosition, enableSway, gap]);

  return (
    <TooltipGroupContext.Provider value={{ activate, deactivate }}>
      <div
        ref={containerRef}
        onMouseLeave={() => deactivate()}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            deactivate();
          }
        }}
        className={cn("relative inline-flex items-center", className)}
      >
        {children}
        <div
          ref={bubbleRef}
          role="tooltip"
          aria-hidden={!visible}
          className={cn(
            "pointer-events-none absolute left-0 top-0 z-[var(--z-popover)] w-max whitespace-nowrap rounded-radius bg-inverse px-2.5 py-1 text-xs font-medium text-fg-inverse shadow-[2px_4px_12px_rgba(0,0,0,0.08)] transition-[opacity,transform] duration-180 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform origin-center",
            visible && active ? "opacity-100" : "opacity-0",
          )}
        >
          {active?.text ?? ""}
        </div>
      </div>
    </TooltipGroupContext.Provider>
  );
}

export type TooltipProps = {
  children: ReactNode;
  tooltipText: string;
  position?: TooltipPosition;
  duration?: TooltipDuration;
  className?: string;
};

const GAP = 10; // final distance from the trigger, in px
const NECK_FROM = 0.38; // progress at which the neck starts to stretch
const SNAP = 0.75; // progress at which it breaks
const RECOIL = 0.2; // how long the two broken ends take to pull back
const START_SCALE = 0.4; // size of the bud as it leaves the trigger

const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

// Slow start, slight overshoot. Closing runs the same curve backwards.
const swell = (t: number) => t * t * (3 - 2 * t) + 0.6 * t * t * t * (1 - t);

export default function Tooltip({
  children,
  tooltipText,
  position = "top",
  duration = 300,
  className,
}: TooltipProps) {
  const group = useContext(TooltipGroupContext);
  const [show, setShow] = useState(false);
  const tooltipId = useId();

  const hostRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const neckRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    if (group) return;
    const host = hostRef.current;
    const bubble = bubbleRef.current;
    const text = textRef.current;
    const neck = neckRef.current;
    if (!host || !bubble || !text || !neck) return;

    const vertical = position === "top" || position === "bottom";
    const sign = position === "top" || position === "left" ? -1 : 1;

    const draw = (p: number) => {
      const W = host.offsetWidth;
      const H = host.offsetHeight;
      const w = bubble.offsetWidth;
      const h = bubble.offsetHeight;

      const eased = swell(p);
      const scale = lerp(START_SCALE, 1, eased);
      const depth = vertical ? h : w;
      // Distance from the trigger's edge to the bubble's near edge.
      // Capped so left and right tooltips (which are wide) time the neck like top and bottom.
      const near = lerp(-Math.min((depth * START_SCALE) / 2, 5), GAP, eased);

      // u points away from the trigger, v runs along its edge.
      const edge = sign < 0 ? 0 : vertical ? H : W;
      const mid = vertical ? W / 2 : H / 2;
      const point = (u: number, v: number) =>
        vertical ? [mid + v, edge + sign * u] : [edge + sign * u, mid + v];

      const [cx, cy] = point(near + (depth * scale) / 2, 0);
      bubble.style.transform = `translate(${cx - w / 2}px, ${
        cy - h / 2
      }px) scale(${scale})`;
      bubble.style.opacity = String(Math.min(1, p * 5));
      bubble.style.visibility = p > 0 ? "visible" : "hidden";
      text.style.opacity = String(Math.max(0, (p - 0.45) / 0.55));

      const stretch = clamp01((p - NECK_FROM) / (SNAP - NECK_FROM));
      const recoil = 1 - clamp01((p - SNAP) / RECOIL); // 1 at the break, 0 when gone
      if (near <= 0 || recoil === 0) {
        neck.style.display = "none";
        return;
      }

      const base =
        Math.min(vertical ? W : H, (vertical ? w : h) * scale) * 0.35;
      const waist = base * (1 - 2 * stretch); // the middle reaches zero width at the break
      const end = near + 1; // overlap the bubble by 1px to hide the seam

      const [x1, y1] = point(0, -base);
      const [x2, y2] = point(end, base);
      const left = Math.min(x1, x2);
      const top = Math.min(y1, y2);
      const at = (u: number, v: number) => {
        const [x, y] = point(u, v);
        return `${x - left} ${y - top}`;
      };

      // One stretching neck, then two tips that shrink back into each side.
      const tip = (end / 2) * recoil;
      const half = base * recoil;
      const path =
        p < SNAP
          ? `M ${at(0, -base)} Q ${at(end / 2, -waist)} ${at(
              end,
              -base
            )} L ${at(end, base)} Q ${at(end / 2, waist)} ${at(0, base)} Z`
          : `M ${at(0, -half)} Q ${at(tip / 2, 0)} ${at(tip, 0)} Q ${at(
              tip / 2,
              0
            )} ${at(0, half)} Z ` +
            `M ${at(end, -half)} Q ${at(end - tip / 2, 0)} ${at(
              end - tip,
              0
            )} Q ${at(end - tip / 2, 0)} ${at(end, half)} Z`;

      Object.assign(neck.style, {
        display: "block",
        left: `${left}px`,
        top: `${top}px`,
        width: `${Math.abs(x2 - x1)}px`,
        height: `${Math.abs(y2 - y1)}px`,
        clipPath: `path("${path}")`,
      });
    };

    const target = show ? 1 : 0;
    const instant = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const step = instant ? 1 : Math.max(0, now - last) / duration;
      last = now;
      progress.current = show
        ? Math.min(target, progress.current + step)
        : Math.max(target, progress.current - step);
      draw(progress.current);
      if (progress.current !== target) frame = requestAnimationFrame(tick);
    };

    tick(last);
    return () => cancelAnimationFrame(frame);
  }, [show, position, duration, tooltipText, group]);

  const handleEnter = () => {
    if (group && hostRef.current) {
      group.activate({
        id: tooltipId,
        text: tooltipText,
        position,
        el: hostRef.current,
      });
    } else {
      setShow(true);
    }
  };

  const handleLeave = () => {
    if (!group) {
      setShow(false);
    }
  };

  const trigger = isValidElement(children)
    ? cloneElement(children as ReactElement<{ "aria-describedby"?: string }>, {
        "aria-describedby": show ? tooltipId : undefined,
      })
    : children;

  return (
    <div
      ref={hostRef}
      className="relative inline-flex"
      onFocus={handleEnter}
      onBlur={handleLeave}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onKeyDown={(event) => event.key === "Escape" && handleLeave()}
    >
      {trigger}
      {!group && (
        <>
          <div
            ref={neckRef}
            aria-hidden="true"
            className="pointer-events-none absolute z-[var(--z-popover)] hidden bg-inverse"
          />
          <div
            ref={bubbleRef}
            id={tooltipId}
            role="tooltip"
            style={{ visibility: "hidden" }}
            className={cn(
              "pointer-events-none absolute left-0 top-0 z-[var(--z-popover)] w-max whitespace-nowrap rounded-radius bg-inverse px-2 py-1 text-xs font-medium text-fg-inverse shadow-sm",
              className
            )}
          >
            <span ref={textRef}>{tooltipText}</span>
          </div>
        </>
      )}
    </div>
  );
}
