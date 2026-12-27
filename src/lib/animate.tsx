"use client";

import {
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useFeelTempo, type FeelTempo } from "./feel";

export type AnimationPreset =
  | "fade"
  | "scale"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "blur";

export type AnimationType = AnimationPreset | readonly AnimationPreset[];

export interface TransitionOptions {
  /** Animation duration in milliseconds (default 180). */
  duration?: number;
  /** Delay before starting in milliseconds (default 0). */
  delay?: number;
  /** CSS timing function (default "cubic-bezier(0.22, 1, 0.36, 1)"). */
  easing?: string;
  /** Starting scale when using "scale" preset (default 0.95). */
  scale?: number;
  /** Slide distance in pixels when using slide presets (default 8). */
  distance?: number;
  /** Blur amount in pixels when using "blur" preset (default 4). */
  blur?: number;
  /** Optional tempo override ("default" | "quick" | "reduced"). */
  tempo?: FeelTempo;
}

export interface TransitionProps extends TransitionOptions {
  /** Controls whether the children are shown or hidden. */
  show: boolean;
  /** Single preset or array of presets combined together (e.g. ["fade", "scale"]). */
  type?: AnimationType;
  /** Optional override for exit animation (defaults to `type`). */
  out?: AnimationType;
  /**
   * When true and `show` starts as true, renders immediately in the visible
   * state without running the initial mount animation (default false).
   */
  initialState?: boolean;
  /** Unmount children after exit finishes (default true). */
  unmountOnExit?: boolean;
  /** Optional CSS transform-origin (e.g. "top center"). */
  origin?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function normalizeTypes(type: AnimationType): AnimationPreset[] {
  return Array.isArray(type) ? [...type] : [type as AnimationPreset];
}

export function buildAnimationStyle(
  type: AnimationType,
  visible: boolean,
  options: TransitionOptions = {},
): CSSProperties {
  const {
    duration = 180,
    delay = 0,
    easing = "cubic-bezier(0.22, 1, 0.36, 1)",
    scale = 0.95,
    distance = 8,
    blur = 4,
  } = options;

  const presets = normalizeTypes(type);
  const transforms: string[] = [];
  const style: CSSProperties = {
    transitionProperty: "opacity, transform, filter",
    transitionDuration: `${duration}ms`,
    transitionDelay: delay ? `${delay}ms` : undefined,
    transitionTimingFunction: easing,
  };

  if (presets.includes("fade")) {
    style.opacity = visible ? 1 : 0;
  }

  if (presets.includes("slideUp")) {
    transforms.push(`translateY(${visible ? 0 : distance}px)`);
  }
  if (presets.includes("slideDown")) {
    transforms.push(`translateY(${visible ? 0 : -distance}px)`);
  }
  if (presets.includes("slideLeft")) {
    transforms.push(`translateX(${visible ? 0 : distance}px)`);
  }
  if (presets.includes("slideRight")) {
    transforms.push(`translateX(${visible ? 0 : -distance}px)`);
  }
  if (presets.includes("scale")) {
    transforms.push(`scale(${visible ? 1 : scale})`);
  }

  if (transforms.length > 0) {
    style.transform = transforms.join(" ");
  }

  if (presets.includes("blur")) {
    style.filter = visible ? "blur(0px)" : `blur(${blur}px)`;
  }

  return style;
}

export function usePresence({
  show,
  duration = 180,
  initialState = false,
  tempo,
}: {
  show: boolean;
  duration?: number;
  initialState?: boolean;
  tempo?: FeelTempo;
}) {
  const { multiplier } = useFeelTempo(tempo);
  const effectiveDuration = Math.round(duration * multiplier);
  const [mounted, setMounted] = useState(show);
  const [visible, setVisible] = useState(show && initialState);

  useEffect(() => {
    if (effectiveDuration <= 0 || prefersReducedMotion()) {
      setMounted(show);
      setVisible(show);
      return;
    }

    if (show) {
      setMounted(true);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    setVisible(false);
    const timer = window.setTimeout(() => {
      setMounted(false);
    }, effectiveDuration);
    return () => window.clearTimeout(timer);
  }, [show, effectiveDuration]);

  return { mounted, visible, duration: effectiveDuration };
}

export function Transition({
  show,
  type = ["fade", "scale"],
  out,
  initialState = false,
  unmountOnExit = true,
  duration = 180,
  delay = 0,
  easing,
  scale,
  distance,
  blur,
  tempo,
  origin,
  className,
  style,
  children,
}: TransitionProps) {
  const { mounted, visible, duration: effectiveDuration } = usePresence({
    show,
    duration,
    initialState,
    tempo,
  });
  const activeType = !show && out ? out : type;

  const animatedStyle = useMemo(
    () =>
      buildAnimationStyle(activeType, visible, {
        duration: effectiveDuration,
        delay,
        easing,
        scale,
        distance,
        blur,
      }),
    [activeType, visible, effectiveDuration, delay, easing, scale, distance, blur],
  );

  if (unmountOnExit && !mounted) {
    return null;
  }

  return (
    <div
      className={className}
      style={{
        transformOrigin: origin,
        ...animatedStyle,
        ...(!unmountOnExit && !mounted ? { pointerEvents: "none" } : undefined),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
