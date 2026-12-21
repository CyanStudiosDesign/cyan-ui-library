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
  useSyncExternalStore,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";

import { moveGlassLight, resetGlassLight } from "@/lib/glass-light";
import light from "@/lib/GlassLight.module.css";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type GlassTempo = "default" | "quick";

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
}

/* -------------------------------------------------------------------------- */
/*  Page-wide tempo                                                           */
/* -------------------------------------------------------------------------- */

let pageTempo: GlassTempo = "default";
const tempoListeners = new Set<() => void>();

/** Set the tempo of every GlassButton that doesn't set its own `tempo`. */
export function setGlassTempo(tempo: GlassTempo) {
  if (tempo === pageTempo) return;
  pageTempo = tempo;
  tempoListeners.forEach((l) => l());
}

const subscribeTempo = (cb: () => void) => {
  tempoListeners.add(cb);
  return () => void tempoListeners.delete(cb);
};
const getTempo = () => pageTempo;
const getServerTempo = (): GlassTempo => "default";

const TEMPO_MS: Record<GlassTempo, number> = { default: 400, quick: 250 };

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
/*  Refraction map                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Chromium is the only engine that renders SVG filters inside `backdrop-filter`.
 * Everywhere else we fall back to a frosted blur so the button still looks like glass.
 */
const subscribeStatic = () => () => {};
const getServerBoolean = () => false;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(listener: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function supportsRefraction() {
  if (typeof navigator === "undefined") return false;
  // Edge, Opera and Brave also report "Chrome/".
  return /Chrome\//.test(navigator.userAgent);
}

/**
 * Paints a displacement map for a pill of w×h px. Neutral grey (128,128) leaves the page alone;
 * inside the bezel, the red/green channels push the sampled pixel inward, strongest at the rim.
 */
function buildDisplacementMap(w: number, h: number, bezel: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w));
  canvas.height = Math.max(1, Math.round(h));
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(canvas.width, canvas.height);
  const r = canvas.height / 2;

  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const cx = Math.min(Math.max(px, r), canvas.width - r);
      const dx = px - cx;
      const dy = py - r;
      const d = Math.hypot(dx, dy) || 1e-6;
      const inside = r - d; // distance to the edge
      let mx = 0;
      let my = 0;
      if (inside >= 0 && inside < bezel) {
        const t = 1 - inside / bezel; // 1 at the rim, 0 at the bezel's inner edge
        const m = Math.pow(t, 2.2); // convex squircle-ish falloff
        mx = -(dx / d) * m;
        my = -(dy / d) * m;
      }
      const i = (y * canvas.width + x) * 4;
      img.data[i] = 128 + mx * 127;
      img.data[i + 1] = 128 + my * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

/* -------------------------------------------------------------------------- */
/*  Glass layers (shared by <button> and asChild)                             */
/* -------------------------------------------------------------------------- */

function GlassLayers({
  filterId,
  width,
  height,
  mapUrl,
  refract,
  material,
  tint,
}: {
  filterId: string;
  width: number;
  height: number;
  mapUrl: string;
  refract: boolean;
  material: "clear" | "tinted";
  tint: number;
}) {
  const bezel = Math.min(height / 2, 14 + height * 0.18);
  const backdrop = refract
    ? `url(#${filterId}) blur(1.5px) saturate(1.6)`
    : "blur(10px) saturate(1.7)";

  return (
    <>
      {refract && width > 0 && mapUrl && (
        <svg
          aria-hidden
          focusable="false"
          width="0"
          height="0"
          style={{ position: "absolute", pointerEvents: "none" }}
        >
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            primitiveUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={width}
            height={height}
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={mapUrl}
              x="0"
              y="0"
              width={width}
              height={height}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={bezel * 2.4}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}

      {/* bends / frosts whatever is behind the button */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
        style={{ backdropFilter: backdrop, WebkitBackdropFilter: backdrop }}
      />

      {/* clear glass: a tint laid over the bent backdrop */}
      {material === "clear" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
          style={{
            background: `rgb(0 0 0 / ${Math.min(Math.max(tint, 0), 1)})`,
          }}
        />
      )}

      {/* top-down sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
        style={{
          background:
            material === "tinted"
              ? "linear-gradient(180deg, rgb(255 255 255 / .28) 0%, rgb(255 255 255 / 0) 55%, rgb(0 0 0 / .08) 100%)"
              : "linear-gradient(180deg, rgb(255 255 255 / .12) 0%, rgb(255 255 255 / 0) 50%)",
        }}
      />

      <span aria-hidden className={`${light.reflection} inset-0`} />

      {/* specular rim + soft drop shadow */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
        style={{
          boxShadow: [
            "inset 0 0 0 1px rgb(255 255 255 / .16)",
            "inset 1.5px 2px 3px -1px rgb(255 255 255 / .55)",
            "inset -1.5px -2px 3px -1px rgb(255 255 255 / .28)",
            "inset 0 0 10px rgb(255 255 255 / .06)",
            "0 6px 18px -6px rgb(0 0 0 / .35)",
          ].join(", "),
        }}
      />
    </>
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
/*  Pull physics                                                              */
/* -------------------------------------------------------------------------- */

const PULL_LIMIT = 16; // px the button can travel from rest
const STIFFNESS = 240;
const DAMPING = 13;

function usePull(
  enabled: boolean,
  rootRef: React.RefObject<HTMLElement | null>
) {
  const s = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    tx: 0,
    ty: 0,
    scale: 1,
    vs: 0,
    ts: 1,
    dragging: false,
    raf: 0,
    last: 0,
    startX: 0,
    startY: 0,
    moved: false,
  });

  const apply = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    const { x, y, scale } = s.current;
    const dist = Math.hypot(x, y);
    const angle = Math.atan2(y, x);
    const stretch = 1 + Math.min(dist / 70, 0.28);
    const squash = 1 - (stretch - 1) * 0.65;
    el.style.transform =
      `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) ` +
      `rotate(${angle}rad) scale(${(stretch * scale).toFixed(4)}, ${(
        squash * scale
      ).toFixed(4)}) rotate(${-angle}rad)`;
  }, [rootRef]);

  const step = useCallback(
    function step(now: number) {
      const st = s.current;
      const dt = Math.min((now - st.last) / 1000 || 0.016, 0.032);
      st.last = now;

      if (st.dragging) {
        // ease towards the rubber-banded pointer position
        st.x += (st.tx - st.x) * Math.min(1, dt * 24);
        st.y += (st.ty - st.y) * Math.min(1, dt * 24);
        st.vx = st.vy = 0;
      } else {
        st.vx += (-STIFFNESS * st.x - DAMPING * st.vx) * dt;
        st.vy += (-STIFFNESS * st.y - DAMPING * st.vy) * dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;
      }
      st.vs +=
        (-STIFFNESS * 1.4 * (st.scale - st.ts) - DAMPING * 0.9 * st.vs) * dt;
      st.scale += st.vs * dt;

      apply();

      const settled =
        !st.dragging &&
        Math.abs(st.x) < 0.02 &&
        Math.abs(st.y) < 0.02 &&
        Math.abs(st.vx) < 0.05 &&
        Math.abs(st.vy) < 0.05 &&
        Math.abs(st.scale - st.ts) < 0.0005 &&
        Math.abs(st.vs) < 0.01;

      if (settled) {
        st.x = st.y = 0;
        st.scale = st.ts;
        st.raf = 0;
        const el = rootRef.current;
        if (el) el.style.transform = "";
      } else {
        st.raf = requestAnimationFrame(step);
      }
    },
    [apply, rootRef]
  );

  const kick = useCallback(() => {
    const st = s.current;
    if (!st.raf) {
      st.last = performance.now();
      st.raf = requestAnimationFrame(step);
    }
  }, [step]);

  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (!enabled || e.button !== 0 || !e.isPrimary) return;
    const st = s.current;
    st.dragging = true;
    st.moved = false;
    st.startX = e.clientX;
    st.startY = e.clientY;
    st.tx = st.ty = 0;
    st.ts = 0.965;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    if (enabled) kick();
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const st = s.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (Math.hypot(dx, dy) > 4) st.moved = true;
    if (!enabled) return;
    // rubber band: travel flattens out towards PULL_LIMIT
    const d = Math.hypot(dx, dy);
    if (d > 0) {
      const eased = PULL_LIMIT * Math.tanh(d / (PULL_LIMIT * 3));
      st.tx = (dx / d) * eased;
      st.ty = (dy / d) * eased;
    }
    kick();
  };

  const release = () => {
    const st = s.current;
    if (!st.dragging) return;
    st.dragging = false;
    st.ts = 1;
    // hand the spring the pointer's last speed so it overshoots a little
    st.vx = (st.tx - st.x) * 6;
    st.vy = (st.ty - st.y) * 6;
    if (enabled) kick();
  };

  /** True (once) when the gesture was a drag, so the click that follows can be swallowed. */
  const consumeDrag = () => {
    const was = s.current.moved && enabled;
    s.current.moved = false;
    return was;
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: release,
    onPointerCancel: release,
    consumeDrag,
  };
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
      disabled,
      ...rest
    },
    forwardedRef
  ) {
    const rawId = useId();
    const filterId = `gb-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const rootRef = useRef<HTMLElement | null>(null);
    const [box, setBox] = useState({ w: 0, h: 0 });
    const refract = useSyncExternalStore(subscribeStatic, supportsRefraction, getServerBoolean) && material === "clear";
    const globalTempo = useSyncExternalStore(
      subscribeTempo,
      getTempo,
      getServerTempo
    );
    const duration = TEMPO_MS[tempo ?? globalTempo];

    const reducedMotion = useSyncExternalStore(subscribeMotion, prefersReducedMotion, getServerBoolean);
    const canPull = pull && !disabled && !reducedMotion;
    const drag = usePull(canPull, rootRef);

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
          refract={refract}
          material={material}
          tint={tint}
        />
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
      light.button,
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
        if (!disabled) moveGlassLight(e.currentTarget, e);
        onPointerEnter?.(e);
      },
      onPointerLeave: (e: ReactPointerEvent<never>) => {
        resetGlassLight(e.currentTarget);
        onPointerLeave?.(e);
      },
      onPointerDown: (e: ReactPointerEvent<never>) => {
        if (disabled) return;
        drag.onPointerDown(e);
        (onPointerDown as ((e: unknown) => void) | undefined)?.(e);
      },
      onPointerMove: (e: ReactPointerEvent<never>) => {
        if (!disabled) moveGlassLight(e.currentTarget, e);
        drag.onPointerMove(e);
        (onPointerMove as ((e: unknown) => void) | undefined)?.(e);
      },
      onPointerUp: (e: ReactPointerEvent<never>) => {
        drag.onPointerUp();
        (onPointerUp as ((e: unknown) => void) | undefined)?.(e);
      },
      onPointerCancel: (e: ReactPointerEvent<never>) => {
        resetGlassLight(e.currentTarget);
        drag.onPointerCancel();
        (onPointerCancel as ((e: unknown) => void) | undefined)?.(e);
      },
      onClick: (e: React.MouseEvent<never>) => {
        if (disabled || drag.consumeDrag()) {
          e.preventDefault();
          return;
        }
        (onClick as ((e: unknown) => void) | undefined)?.(e);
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
        ref: (node: HTMLElement | null) => {
          setRefs(node);
          const ref = child.props.ref;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        },
        ...(disabled ? { "aria-disabled": true, tabIndex: -1 } : {}),
        className: `${classes} ${child.props.className ?? ""}`,
        style: { ...style, ...child.props.style },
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
        style={style}
      >
        {content(children)}
      </button>
    );
  }
);

export default GlassButton;
