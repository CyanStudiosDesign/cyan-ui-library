"use client";

import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from "react";

import { buildDisplacementMap, DEFAULT_GLASS_PRESS_TINT, DEFAULT_GLASS_TINT, GlassDisplacementFilter, useGlassReducedMotion, useGlassRefraction } from "@/lib/glass-optics";
import { useGlassTempo, type GlassTempo } from "@/lib/glass-tempo";
import { GlassLens } from "./GlassLens";
import { clamp, useGlassMotion } from "@/lib/useGlassMotion";
import styles from "./GlassButton.module.css";
import effects from "@/lib/GlassEffects.module.css";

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
  /** Image used as the source for WebGL refraction in clear mode. */
  src?: string;
  /** Element displaying the same centered image. Defaults to the button's parent. */
  backdropRef?: RefObject<HTMLElement | null>;
  fit?: "cover" | "contain";
  /** Strength of optical displacement (0–2). */
  refraction?: number;
  /** Color separation at the refracted rim (0–1, sampled image only). */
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
  sm: { h: "h-8 px-4 text-xs gap-1.5", icon: "size-3.5" },
  md: { h: "h-10 px-5 text-sm gap-2", icon: "size-4" },
  lg: { h: "h-12 px-6 text-base gap-2", icon: "size-[18px]" },
  xl: { h: "h-16 px-8 text-lg gap-3", icon: "size-6" },
} as const;

/* -------------------------------------------------------------------------- */
/*  Glass layers (shared by <button> and asChild)                             */
/* -------------------------------------------------------------------------- */

function GlassLayers({
  filterId, width, height, mapUrl, material, refraction, frost, shadow, elevation, lens,
}: {
  filterId: string;
  width: number;
  height: number;
  mapUrl: string;
  material: "clear" | "tinted";
  refraction: number;
  frost: number;
  shadow: number;
  elevation: number;
  lens: ReactNode;
}) {
  const bezel = Math.min(height / 2, 14 + height * 0.18);
  const blur = mapUrl ? 0.8 + frost * 9 : material === "tinted" ? 7 + frost * 12 : 3 + frost * 12;
  const backdrop = `${mapUrl ? `url(#${filterId}) ` : ""}blur(${blur}px) saturate(1.25)`;

  return (
    <span
      aria-hidden
      className={styles.surface}
      style={{ boxShadow: `0 ${2 + elevation * 9}px ${6 + elevation * 16}px -3px rgb(0 0 0 / ${shadow * .65})` }}
    >
      {mapUrl && (
        <GlassDisplacementFilter id={filterId} map={mapUrl} width={width} height={height}
          scale={bezel * 1.75 * refraction * (0.75 + elevation * 0.65)} />
      )}
      <span
        className="absolute inset-0 rounded-[inherit]"
        style={{ backdropFilter: backdrop, WebkitBackdropFilter: backdrop }}
      />
      {lens}
      {material === "clear" && <span className={styles.tint} />}
      <span className={effects.rimLayers}>
        <span className={styles.rim} />
        <span className={effects.hoverLight} />
      </span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Label with a crossfade when its text changes                              */
/* -------------------------------------------------------------------------- */

function Label({
  children,
  duration,
}: {
  children: ReactNode;
  duration: number;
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

  // Derive state during render: when the text changes, keep the old one around to fade out.
  if (key !== null && key !== shown.key) {
    setShown({ cur: children, key, prev: shown.key === null ? null : shown.cur, n: shown.n + 1 });
  } else if (key === null && shown.cur !== children) {
    setShown({ cur: children, key, prev: null, n: shown.n });
  }

  const animated = shown.prev !== null;
  const dur = `${duration}ms`;

  return (
    <span
      className="gb-label relative inline-flex items-center justify-center whitespace-nowrap"
      style={{ "--gb-dur": dur } as CSSProperties}
    >
      <style>{`
        @keyframes gb-in{from{opacity:0;filter:blur(4px);transform:translateY(35%) scale(.96)}to{opacity:1;filter:blur(0);transform:none}}
        @keyframes gb-out{from{opacity:1;filter:blur(0);transform:none}to{opacity:0;filter:blur(4px);transform:translateY(-35%) scale(.96)}}
        @media (prefers-reduced-motion:reduce){.gb-label *{animation-duration:1ms!important}}
      `}</style>
      <span
        key={shown.n}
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
      size = "md",
      icon,
      iconPosition = "end",
      tint = 0.6,
      asChild = false,
      pull = true,
      interaction = pull ? "drag" : "follow",
      src,
      backdropRef,
      fit = "cover",
      refraction = 1,
      dispersion = .35,
      reflection = 1,
      frost = 0,
      color,
      highlightColor,
      shadow = .5,
      elevation = .4,
      smoothness = .5,
      wobble = .5,
      maxDevicePixelRatio = 2,
      className,
      style,
      children,
      onClick,
      onPointerEnter,
      onPointerLeave,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onLostPointerCapture,
      onKeyDown,
      onKeyUp,
      onBlur,
      disabled,
      ...rest
    },
    forwardedRef
  ) {
    const rawId = useId();
    const filterId = `gb-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const rootRef = useRef<HTMLElement | null>(null);
    const redraw = useRef<(() => void) | null>(null);
    const [box, setBox] = useState({ w: 0, h: 0 });
    const refract = useGlassRefraction() && material === "clear" && refraction > 0;
    const duration = useGlassTempo(tempo);
    const reducedMotion = useGlassReducedMotion();
    const canPress = !disabled && rest["aria-disabled"] !== true && rest["aria-disabled"] !== "true";
    const motionEnabled = canPress && !reducedMotion;
    const canPull = interaction === "drag" && motionEnabled;
    const motion = useGlassMotion(rootRef, redraw, {
      enabled: motionEnabled,
      canPress,
      pull: canPull,
      follow: interaction !== "static",
      smoothness: clamp(smoothness),
      wobble: clamp(wobble),
    });

    const materialStyle = {
      "--gb-reflection": clamp(reflection),
      "--gb-tint": `${clamp(tint) * 100}%`,
      "--glass-merge-color": `color-mix(in srgb, ${color || "#000"} ${clamp(tint) * 100}%, transparent)`,
      "--gb-color": color,
      "--gb-default-tint": DEFAULT_GLASS_TINT,
      "--gb-press-color": highlightColor || DEFAULT_GLASS_PRESS_TINT,
      ...(material === "tinted" && color ? { backgroundColor: color } : {}),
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

    useEffect(() => {
      const el = rootRef.current;
      if (!el) return;
      const measure = () => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        setBox((b) => (b.w === w && b.h === h ? b : { w, h }));
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    const mapUrl = useMemo(() => {
      if (!refract || !box.w) return "";
      return buildDisplacementMap(
        box.w,
        box.h,
        Math.min(box.h / 2, 14 + box.h * 0.18)
      );
    }, [refract, box.w, box.h]);

    const sz = SIZES[size];
    const iconEl = icon ? (
      <span
        aria-hidden
        className={`inline-flex shrink-0 items-center justify-center [&>svg]:size-full ${sz.icon}`}
      >
        {icon}
      </span>
    ) : null;

    const content = (inner: ReactNode) => (
      <>
        <GlassLayers
          filterId={filterId}
          width={box.w}
          height={box.h}
          mapUrl={mapUrl}
          material={material}
          refraction={clamp(refraction, 0, 2)}
          frost={clamp(frost)}
          shadow={clamp(shadow)}
          elevation={clamp(elevation)}
          lens={src && material === "clear" && (
            <GlassLens
              root={rootRef} backdropRef={backdropRef} redraw={redraw}
              src={src} fit={fit} refraction={clamp(refraction, 0, 2)}
              dispersion={clamp(dispersion)} reflection={clamp(reflection)} frost={clamp(frost)}
              elevation={clamp(elevation)} pixelRatio={clamp(maxDevicePixelRatio, 1, 3)}
            />
          )}
        />
        <span aria-hidden className={effects.pressTint} />
        <span
          className={`relative z-10 inline-flex items-center justify-center ${sz.h
            .split(" ")
            .filter((c) => c.startsWith("gap"))
            .join(" ")}`}
        >
          {iconPosition === "start" && iconEl}
          <Label duration={duration}>{inner}</Label>
          {iconPosition === "end" && iconEl}
        </span>
      </>
    );

    const classes = [
      styles.button,
      "relative isolate inline-flex shrink-0 cursor-pointer select-none items-center justify-center rounded-full",
      "font-medium tracking-[-0.01em]",
      canPull ? "touch-none" : "",
      "outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
      "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
      material === "clear" ? "text-white" : "",
      sz.h,
      className ?? "",
    ].join(" ");

    const handlers = {
      onPointerEnter: (e: ReactPointerEvent<never>) => {
        motion.enter(e);
        onPointerEnter?.(e);
      },
      onPointerLeave: (e: ReactPointerEvent<never>) => {
        motion.leave();
        onPointerLeave?.(e);
      },
      onPointerDown: (e: ReactPointerEvent<never>) => {
        if (disabled) return;
        onPointerDown?.(e);
        if (!e.defaultPrevented) motion.down(e);
      },
      onPointerMove: (e: ReactPointerEvent<never>) => {
        motion.move(e);
        (onPointerMove as ((e: unknown) => void) | undefined)?.(e);
      },
      onPointerUp: (e: ReactPointerEvent<never>) => {
        motion.release(e);
        (onPointerUp as ((e: unknown) => void) | undefined)?.(e);
      },
      onPointerCancel: (e: ReactPointerEvent<never>) => {
        motion.leave();
        motion.release(e);
        (onPointerCancel as ((e: unknown) => void) | undefined)?.(e);
      },
      onLostPointerCapture: (e: ReactPointerEvent<never>) => {
        motion.release(e);
        onLostPointerCapture?.(e);
      },
      onKeyDown: (e: React.KeyboardEvent<never>) => {
        onKeyDown?.(e);
        if (!e.defaultPrevented) motion.keyDown(e);
      },
      onKeyUp: (e: React.KeyboardEvent<never>) => {
        motion.keyUp(e);
        onKeyUp?.(e);
      },
      onBlur: (e: React.FocusEvent<never>) => {
        motion.blur();
        onBlur?.(e);
      },
      onClick: (e: React.MouseEvent<never>) => {
        const dragged = motion.consumeDrag();
        if (disabled || rest["aria-disabled"] === true || rest["aria-disabled"] === "true" || (e.detail !== 0 && dragged)) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      },
    };

    if (asChild) {
      if (!isValidElement(children)) return null;
      const only = Children.only(children);
      const child = only as ReactElement<{
        className?: string;
        style?: CSSProperties;
        children?: ReactNode;
        ref?: React.Ref<HTMLElement>;
        tabIndex?: number;
        onClick?: React.MouseEventHandler<HTMLElement>;
        onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
        onKeyUp?: React.KeyboardEventHandler<HTMLElement>;
        onBlur?: React.FocusEventHandler<HTMLElement>;
      }>;
      return cloneElement(child, {
        ...(rest as object),
        ...handlers,
        onClick: (event: React.MouseEvent<HTMLElement>) => {
          if (disabled) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          handlers.onClick(event as React.MouseEvent<never>);
          if (!event.defaultPrevented) child.props.onClick?.(event);
        },
        onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => {
          child.props.onKeyDown?.(event);
          handlers.onKeyDown(event as React.KeyboardEvent<never>);
        },
        onKeyUp: (event: React.KeyboardEvent<HTMLElement>) => {
          child.props.onKeyUp?.(event);
          handlers.onKeyUp(event as React.KeyboardEvent<never>);
        },
        onBlur: (event: React.FocusEvent<HTMLElement>) => {
          child.props.onBlur?.(event);
          handlers.onBlur(event as React.FocusEvent<never>);
        },
        ref: (node: HTMLElement | null) => {
          setRefs(node);
          const ref = child.props.ref;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        },
        ...(disabled ? { "aria-disabled": true, tabIndex: -1 } : {}),
        className: `${classes} ${child.props.className ?? ""}`,
        "data-material": material,
        "data-glass-button": "",
        "data-glass-merge-surface": "",
        style: { ...materialStyle, ...child.props.style },
        children: content(child.props.children),
      } as never);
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
