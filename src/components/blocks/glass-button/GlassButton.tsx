"use client";

import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";

import { Slot } from "@radix-ui/react-slot";
import { DEFAULT_GLASS_PRESS_TINT, DEFAULT_GLASS_TINT } from "@/lib/glass-optics";
import { useGlassTempo, type GlassTempo } from "@/lib/glass-tempo";
import { GlassLayer } from "@/lib/liquid-glass/glass-layer";
import { clamp } from "@/motion/wavy";
import styles from "./GlassButton.module.css";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export { setGlassTempo, type GlassTempo } from "@/lib/glass-tempo";

export interface GlassButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  /** quick: label changes in 250 ms instead of 400. Omit to follow setGlassTempo. */
  tempo?: GlassTempo;
  /** clear bends the page; tinted uses the element's own background colour. */
  material?: "clear" | "tinted";
  /** default uses crisp clear/tinted optics; ios uses frosted iOS-style liquid glass for higher legibility. */
  variant?: "default" | "ios";
  /** Height 32, 40, 48 or 64 px. */
  size?: "sm" | "md" | "lg" | "xl";
  /** An icon element. */
  icon?: ReactNode;
  /** Which side the icon sits on. */
  iconPosition?: "start" | "end";
  /** Clear glass only: how much tint covers the backdrop (0–1). */
  tint?: number;
  /** Put the glass on the single child element instead of a <button>. */
  asChild?: boolean;
  /** Hold and drag: follows the pointer a little, stretches, swings back on release. */
  pull?: boolean;
  /** Follow tracks pointer light. Drag also pulls the glass. Static holds the light still. */
  interaction?: "follow" | "drag" | "static";
  /** CSS selector for the ancestor element whose contents clear glass refracts/reflects (defaults to document.body). */
  backdrop?: string;
  /** @deprecated Handled automatically by GlassLayer DOM snapshot. */
  src?: string;
  /** @deprecated Handled automatically by GlassLayer DOM snapshot. */
  backdropRef?: RefObject<HTMLElement | null>;
  /** @deprecated Handled automatically by GlassLayer DOM snapshot. */
  fit?: "cover" | "contain";
  /** Strength of optical displacement (0–2). */
  refraction?: number;
  /** Color separation at the refracted rim (0–1). */
  dispersion?: number;
  /** Strength of the directional reflections (0–1). */
  reflection?: number;
  /** Amount of frosting (0–1). */
  frost?: number;
  /** The clear tint or tinted surface color. Accepts CSS colors and tokens. */
  color?: string;
  /** Color of the brief flash when activated. */
  highlightColor?: string;
  shadow?: number;
  elevation?: number;
  smoothness?: number;
  wobble?: number;
  maxDevicePixelRatio?: number;
}

/* -------------------------------------------------------------------------- */
/*  Sizing                                                                    */
/* -------------------------------------------------------------------------- */

const SIZES = {
  sm: { h: "h-8 px-4 text-xs gap-1.5", icon: "size-3.5", padX: 32 },
  md: { h: "h-10 px-5 text-sm gap-2", icon: "size-4", padX: 40 },
  lg: { h: "h-12 px-6 text-base gap-2", icon: "size-[18px]", padX: 48 },
  xl: { h: "h-16 px-8 text-lg gap-3", icon: "size-6", padX: 64 },
} as const;

/* -------------------------------------------------------------------------- */
/*  Label with a crossfade when its text changes                              */
/* -------------------------------------------------------------------------- */

function Label({
  children,
  duration,
  fullWidth,
}: {
  children: ReactNode;
  duration: number;
  fullWidth?: boolean;
}) {
  const key =
    typeof children === "string" || typeof children === "number"
      ? String(children)
      : null;
  const [shown, setShown] = useState<{
    cur: ReactNode;
    key: string | null;
    prev: ReactNode;
    n: number;
  }>({
    cur: children,
    key,
    prev: null,
    n: 0,
  });

  if (key !== null && key !== shown.key) {
    setShown({ cur: children, key, prev: shown.key === null ? null : shown.cur, n: shown.n + 1 });
  } else if (key === null && shown.cur !== children) {
    setShown({ cur: children, key, prev: null, n: shown.n });
  }

  const animated = shown.prev !== null;
  const dur = `${duration}ms`;

  return (
    <span
      className={`gb-label relative items-center justify-center whitespace-nowrap ${
        fullWidth ? "flex w-full" : "inline-flex"
      }`}
      style={{ "--gb-dur": dur } as CSSProperties}
    >
      <style>{`
        @keyframes gb-in{from{opacity:0;filter:blur(4px);transform:translateY(35%) scale(.96)}to{opacity:1;filter:blur(0);transform:none}}
        @keyframes gb-out{from{opacity:1;filter:blur(0);transform:none}to{opacity:0;filter:blur(4px);transform:translateY(-35%) scale(.96)}}
        @media (prefers-reduced-motion:reduce){.gb-label *{animation-duration:1ms!important}}
      `}</style>
      <span
        key={shown.n}
        className={fullWidth ? "w-full" : undefined}
        style={
          animated
            ? { animation: `gb-in var(--gb-dur) cubic-bezier(.2,.8,.2,1) both` }
            : undefined
        }
      >
        {shown.cur}
      </span>
      {animated && (
        <span
          key={`prev-${shown.n}`}
          aria-hidden
          className="absolute inset-0 inline-flex items-center justify-center"
          style={{
            animation: `gb-out calc(var(--gb-dur) * .7) cubic-bezier(.4,0,1,1) both`,
          }}
          onAnimationEnd={() =>
            setShown((s) => (s.prev ? { ...s, prev: null } : s))
          }
        >
          {shown.prev}
        </span>
      )}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export const GlassButton = forwardRef<HTMLElement, GlassButtonProps>(
  function GlassButton(
    {
      tempo,
      material = "clear",
      variant = "default",
      size = "md",
      icon,
      iconPosition = "end",
      tint = 0.6,
      asChild = false,
      pull = true,
      interaction = pull ? "drag" : "follow",
      backdrop,
      src: _src,
      backdropRef: _backdropRef,
      fit: _fit,
      refraction = 1,
      dispersion = 0.35,
      reflection = 1,
      frost = 0,
      color,
      highlightColor,
      shadow = 0.5,
      elevation: _elevation,
      smoothness = 0.5,
      wobble = 0.5,
      maxDevicePixelRatio: _maxDevicePixelRatio,
      className,
      style,
      children,
      onClick,
      onPointerDown,
      onPointerUp,
      onPointerLeave,
      onPointerCancel,
      disabled,
      ...rest
    },
    forwardedRef
  ) {
    void _src;
    void _backdropRef;
    void _fit;
    void _elevation;
    void _maxDevicePixelRatio;

    const rootRef = useRef<HTMLElement | null>(null);
    const innerRef = useRef<HTMLSpanElement | null>(null);
    const dragStart = useRef({ x: 0, y: 0 });
    const dragged = useRef(false);
    const [holding, setHolding] = useState(false);
    const [measuredWidth, setMeasuredWidth] = useState<number | undefined>(undefined);

    const sz = SIZES[size];

    const hasExplicitWidth = Boolean(
      className
        ?.split(/\s+/)
        .some((c) => c === "w-full" || c === "!w-full" || /^!?w-(?:\d+|\[.+\])$/.test(c)),
    );

    useLayoutEffect(() => {
      if (hasExplicitWidth) {
        setMeasuredWidth(undefined);
        return;
      }
      const inner = innerRef.current;
      if (!inner) return;
      const next = Math.ceil(inner.getBoundingClientRect().width + sz.padX);
      setMeasuredWidth((prev) => (prev === next ? prev : next));
    }, [children, icon, iconPosition, sz.padX, hasExplicitWidth]);

    useEffect(() => {
      const root = rootRef.current;
      if (!root || measuredWidth === undefined) return;
      let frame = 0;
      const start = performance.now();
      const tick = (now: number) => {
        root.dispatchEvent(new Event("glass-measure"));
        if (now - start < 420) {
          frame = requestAnimationFrame(tick);
        }
      };
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }, [measuredWidth]);

    const duration = useGlassTempo(tempo);
    const blockedByProps =
      Boolean(disabled) ||
      rest["aria-disabled"] === true ||
      rest["aria-disabled"] === "true";
    const canPull = interaction === "drag" && !blockedByProps;
    const swell = interaction !== "static" && !blockedByProps;

    const baseFill = color || DEFAULT_GLASS_TINT;
    const pressTint = highlightColor || DEFAULT_GLASS_PRESS_TINT;

    const materialStyle = {
      "--gb-reflection": clamp(reflection),
      "--gb-tint": material === "clear" ? `${clamp(tint) * 4}%` : `${clamp(tint) * 100}%`,
      "--glass-merge-color": `color-mix(in srgb, ${color || (material === "clear" ? "#ffffff" : "#000")} ${material === "clear" ? clamp(tint) * 4 : clamp(tint) * 100}%, transparent)`,
      "--gb-color": color || (material === "clear" ? "#ffffff" : undefined),
      "--gb-default-tint": DEFAULT_GLASS_TINT,
      "--gb-press-color": pressTint,
      backgroundColor:
        material === "clear"
          ? "transparent"
          : holding && highlightColor
          ? `color-mix(in srgb, ${highlightColor} 56%, ${baseFill})`
          : baseFill,
      ...(measuredWidth !== undefined && style?.width === undefined
        ? {
            width: measuredWidth,
            transition: "width 380ms cubic-bezier(0.22, 1, 0.36, 1)",
          }
        : {}),
      isolation: "isolate",
      ...style,
    } as CSSProperties;

    const setRefs = useCallback(
      (node: HTMLElement | null) => {
        rootRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef]
    );

    const iconEl = icon ? (
      <span
        aria-hidden
        className={`inline-flex shrink-0 items-center justify-center [&>svg]:size-full ${sz.icon}`}
      >
        {icon}
      </span>
    ) : null;

    const isIos = variant === "ios";

    const content = (inner: ReactNode) => (
      <>
        <GlassLayer
          material={material}
          surface={isIos ? "frosted" : undefined}
          backdrop={backdrop}
          tint={
            isIos
              ? material === "clear"
                ? 0.22
                : undefined
              : material === "clear"
              ? clamp(tint) * 0.02
              : undefined
          }
          blur={isIos ? Math.max(12, clamp(frost) * 14) : frost > 0 ? clamp(frost) * 12 : undefined}
          pull={canPull}
          swell={swell}
          smoothness={clamp(smoothness)}
          wobble={clamp(wobble)}
          disabled={blockedByProps}
          optics={
            isIos
              ? {
                  refraction: clamp(refraction, 0, 2) * 0.65,
                  dispersion: clamp(dispersion) * 0.5,
                  reflection: Math.max(0.85, clamp(reflection)),
                  shadow: clamp(shadow) * 0.35,
                  inner: 0.14,
                  light: holding ? 1.9 : 1.5,
                  fresnel: holding ? 1.65 : 1.35,
                  cursorLight: interaction !== "static",
                  borderColor: "#ffffff",
                  borderAlpha: 0.34,
                  borderWidth: 1,
                  dark: {
                    tintColor: "#ffffff",
                    tint: 0.18,
                    borderColor: "#ffffff",
                    borderAlpha: 0.28,
                  },
                  ...(material === "clear" ? { tintColor: color || "#ffffff" } : {}),
                }
              : {
                  refraction: clamp(refraction, 0, 2),
                  dispersion: clamp(dispersion),
                  reflection: clamp(reflection),
                  shadow: material === "clear" ? 0 : clamp(shadow) * 0.4,
                  inner: material === "clear" ? 0 : 1,
                  mirror: material === "clear" ? 0 : undefined,
                  caustic: material === "clear" ? 0 : undefined,
                  light: material === "clear" ? (holding ? 1.9 : 1.45) : 1,
                  fresnel: material === "clear" ? (holding ? 1.65 : 1.25) : 1,
                  cursorLight: interaction !== "static",
                  dark: { tintColor: "#ffffff", tint: 0.05 },
                  ...(material === "clear" ? { tintColor: color || "#ffffff" } : {}),
                }
          }
        />
        <span
          ref={innerRef}
          className={`relative z-10 items-center justify-center whitespace-nowrap ${
            className?.split(/\s+/).some((c) => c === "w-full" || c === "!w-full")
              ? "flex w-full"
              : "inline-flex"
          } ${sz.h
            .split(" ")
            .filter((c) => c.startsWith("gap"))
            .join(" ")}`}
        >
          {iconPosition === "start" && iconEl}
          <Label
            duration={duration}
            fullWidth={className?.split(/\s+/).some((c) => c === "w-full" || c === "!w-full")}
          >
            {inner}
          </Label>
          {iconPosition === "end" && iconEl}
        </span>
      </>
    );

    const classes = [
      styles.button,
      "relative isolate inline-flex shrink-0 cursor-pointer select-none items-center justify-center rounded-full",
      "font-medium tracking-[-0.01em]",
      canPull ? "touch-none" : "",
      "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
      "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
      material === "clear" ? "text-fg" : "",
      sz.h,
      className ?? "",
    ].join(" ");

    const handlers = {
      onPointerDown: (e: ReactPointerEvent<never>) => {
        if (blockedByProps) return;
        dragStart.current = { x: e.clientX, y: e.clientY };
        dragged.current = false;
        if (e.button === 0) setHolding(true);
        onPointerDown?.(e);
      },
      onPointerUp: (e: ReactPointerEvent<never>) => {
        setHolding(false);
        dragged.current =
          Math.hypot(e.clientX - dragStart.current.x, e.clientY - dragStart.current.y) > 8;
        onPointerUp?.(e);
      },
      onPointerLeave: (e: ReactPointerEvent<never>) => {
        setHolding(false);
        onPointerLeave?.(e);
      },
      onPointerCancel: (e: ReactPointerEvent<never>) => {
        setHolding(false);
        onPointerCancel?.(e);
      },
      onClick: (e: React.MouseEvent<never>) => {
        const wasDragged = dragged.current;
        dragged.current = false;
        if (blockedByProps || (e.detail !== 0 && wasDragged)) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      },
    };

    if (asChild) {
      if (!isValidElement(children)) return null;
      const only = Children.only(children) as ReactElement<{
        children?: ReactNode;
      }>;
      return (
        <Slot
          {...(rest as object)}
          {...handlers}
          ref={setRefs}
          className={classes}
          data-material={material}
          data-glass-host=""
          data-glass-button=""
          data-glass-merge-surface=""
          style={materialStyle}
          {...(blockedByProps ? { "aria-disabled": true, tabIndex: -1 } : {})}
        >
          {cloneElement(only, undefined, content(only.props.children))}
        </Slot>
      );
    }

    return (
      <button
        {...rest}
        {...handlers}
        ref={setRefs as (n: HTMLButtonElement | null) => void}
        type={rest.type ?? "button"}
        disabled={disabled}
        className={classes}
        data-material={material}
        data-glass-host=""
        data-glass-button=""
        data-glass-merge-surface=""
        style={materialStyle}
      >
        {content(children)}
      </button>
    );
  }
);

export default GlassButton;
