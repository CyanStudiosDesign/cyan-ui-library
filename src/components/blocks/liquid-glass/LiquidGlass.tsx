"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  GlassLayer,
  resolveGlassPreset,
  type GlassPresetConfig,
  type GlassVariant,
} from "@/lib/liquid-glass";
import { cn } from "@/lib/cn";

export interface LiquidGlassPosition {
  /** Horizontal offset in px relative to the parent container's center. */
  x: number;
  /** Vertical offset in px relative to the parent container's center. */
  y: number;
}

export interface LiquidGlassProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Material optical preset. Individual optic props override preset defaults. */
  variant?: GlassVariant;
  /** Bevel width as a fraction of lens side (0.01..0.5). */
  bevel?: number;
  /** Rim displacement strength as a fraction of lens side (0..0.45). */
  displacement?: number;
  /** Pre-displacement Gaussian blur sigma as a fraction of lens side (0..0.25). */
  blur?: number;
  /** Symmetric R/B chromatic dispersion scale around displacement (e.g. 0.15 = +/-15%). */
  dispersion?: number;
  /** Veil tint opacity applied after displacement (0..1). */
  tint?: number;
  /** Veil tint color (CSS color string). */
  tintColor?: string;
  /** Specular ~1px rim highlight intensity (0..1.5). */
  rim?: number;
  /** Outer contact and drop shadow intensity (0..1). */
  shadow?: number;
  /** Corner radius as a fraction of lens side (0..0.5, default 0.25). */
  cornerRadius?: number;
  /** Use Apple-style continuous-curvature squircle geometry (default true). */
  squircle?: boolean;
  /** Explicit pixel side length; omit to size dynamically from `sizeFraction` of parent width. */
  size?: number;
  /** Fraction of parent container width when `size` is omitted (default 0.3). */
  sizeFraction?: number;
  /** Aspect ratio width / height of the lens (default 1). */
  aspectRatio?: number;
  /** Allow dragging with pointer and keyboard arrow keys (default true). */
  draggable?: boolean;
  /** Show the translucent round grab handle below-right of center (default true). */
  handle?: boolean;
  /** CSS selector for ancestor backdrop container whose pixels refract live. */
  backdrop?: string;
  /** Cache bounded backdrop snapshot once so drag frames only pan GPU UVs (default true). */
  cacheBackdrop?: boolean;
  /** Re-capture DOM backdrop continuously for video or animated content (default false). */
  live?: boolean;
  /** Controlled center-relative offset `{ x, y }` in px. */
  position?: LiquidGlassPosition;
  /** Initial center-relative offset `{ x, y }` in px. */
  defaultPosition?: LiquidGlassPosition;
  /** Initial offset as fraction of container dimensions `{ x: -0.5..0.5, y: -0.5..0.5 }`. */
  initialFraction?: LiquidGlassPosition;
  /** Fired whenever target lens offset changes (drag or keyboard). */
  onPositionChange?: (pos: LiquidGlassPosition) => void;
  /** Arrow key step size in px (default 16; Shift multiplies by 3). */
  keyboardStep?: number;
  /** Disable interactions and pointer pull. */
  disabled?: boolean;
  /** Optional content rendered inside the lens surface above the optics. */
  children?: ReactNode;
}

const clampNum = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const SPRING_K = 260;
const SPRING_DAMPING = 24;
const VIEWPORT_PADDING = 8;

/**
 * Unified optical Liquid Glass lens supporting four material presets (`prism-warp`,
 * `deep-dome`, `clear-crystal`, `frost-veil`) with per-parameter overrides, cached
 * per-shape displacement LUT, separable pre-blur, spring dragging with subtle velocity
 * tilt, keyboard positioning, and reduced-motion / reduced-transparency accessibility.
 */
export const LiquidGlass = forwardRef<HTMLDivElement, LiquidGlassProps>(
  function LiquidGlass(
    {
      variant = "prism-warp",
      bevel,
      displacement,
      blur,
      dispersion,
      tint,
      tintColor,
      rim,
      shadow,
      cornerRadius,
      squircle,
      size,
      sizeFraction = 0.3,
      aspectRatio = 1,
      draggable = true,
      handle = true,
      backdrop,
      cacheBackdrop = true,
      live = false,
      position,
      defaultPosition,
      initialFraction = { x: 0.14, y: -0.08 },
      onPositionChange,
      keyboardStep = 16,
      disabled = false,
      className,
      style,
      children,
      onKeyDown,
      onPointerDown,
      ...rest
    },
    forwardedRef,
  ) {
    const lensRef = useRef<HTMLDivElement | null>(null);
    const [autoSide, setAutoSide] = useState(180);
    const [dragging, setDragging] = useState(false);
    const reducedMotionRef = useRef(false);
    const [reducedTransparency, setReducedTransparency] = useState(false);

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        lensRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef],
    );

    const presetOverrides = useMemo<Partial<GlassPresetConfig>>(
      () => ({
        ...(bevel !== undefined ? { bevel } : {}),
        ...(displacement !== undefined ? { displacement } : {}),
        ...(blur !== undefined ? { blur } : {}),
        ...(dispersion !== undefined ? { dispersion } : {}),
        ...(tint !== undefined ? { tint } : {}),
        ...(tintColor !== undefined ? { tintColor } : {}),
        ...(rim !== undefined ? { rim } : {}),
        ...(shadow !== undefined ? { shadow } : {}),
        ...(cornerRadius !== undefined ? { cornerRadius } : {}),
        ...(squircle !== undefined ? { squircle } : {}),
      }),
      [
        bevel,
        displacement,
        blur,
        dispersion,
        tint,
        tintColor,
        rim,
        shadow,
        cornerRadius,
        squircle,
      ],
    );

    const config = useMemo(
      () => resolveGlassPreset(variant, presetOverrides),
      [variant, presetOverrides],
    );

    const side = size ?? autoSide;
    const widthPx = Math.round(Math.max(48, side * Math.max(0.4, aspectRatio)));
    const heightPx = Math.round(Math.max(48, side));
    const radiusPx = Math.round(config.cornerRadius * Math.min(widthPx, heightPx));

    const boundsRef = useRef({ minX: -200, maxX: 200, minY: -200, maxY: 200, cw: 600, ch: 400 });
    const springRef = useRef({
      x: defaultPosition?.x ?? 0,
      y: defaultPosition?.y ?? 0,
      tx: defaultPosition?.x ?? 0,
      ty: defaultPosition?.y ?? 0,
      vx: 0,
      vy: 0,
      initialized: Boolean(defaultPosition || position),
      raf: 0,
      last: 0,
    });
    const dragRef = useRef<{
      pointerId: number;
      startX: number;
      startY: number;
      originTx: number;
      originTy: number;
    } | null>(null);

    const clampTarget = useCallback((x: number, y: number): LiquidGlassPosition => {
      const b = boundsRef.current;
      return {
        x: clampNum(x, b.minX, b.maxX),
        y: clampNum(y, b.minY, b.maxY),
      };
    }, []);

    const applyTransform = useCallback(
      (x: number, y: number, vx: number, vy: number) => {
        const el = lensRef.current;
        if (!el) return;
        const reduced = reducedMotionRef.current;
        const rx = reduced ? 0 : clampNum(-vy * 0.0055, -3.5, 3.5);
        const ry = reduced ? 0 : clampNum(vx * 0.0055, -3.5, 3.5);
        const speed = Math.hypot(vx, vy);
        const sx = reduced ? 1 : 1 + clampNum(Math.abs(vx) * 0.000035, 0, 0.028) - clampNum(Math.abs(vy) * 0.000018, 0, 0.014);
        const sy = reduced ? 1 : 1 + clampNum(Math.abs(vy) * 0.000035, 0, 0.028) - clampNum(Math.abs(vx) * 0.000018, 0, 0.014);
        const activeLift = dragRef.current && !reduced && speed > 1 ? 1.008 : 1;
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${(sx * activeLift).toFixed(4)}, ${(sy * activeLift).toFixed(4)})`;
        el.dispatchEvent(new Event("glass-measure"));
      },
      [],
    );

    const wakeSpring = useCallback(() => {
      const s = springRef.current;
      if (reducedMotionRef.current) {
        if (s.raf) {
          cancelAnimationFrame(s.raf);
          s.raf = 0;
        }
        s.x = s.tx;
        s.y = s.ty;
        s.vx = 0;
        s.vy = 0;
        applyTransform(s.x, s.y, 0, 0);
        return;
      }
      if (s.raf) return;
      s.last = performance.now();
      const tick = (now: number) => {
        s.raf = 0;
        if (reducedMotionRef.current) {
          s.x = s.tx;
          s.y = s.ty;
          s.vx = 0;
          s.vy = 0;
          applyTransform(s.x, s.y, 0, 0);
          return;
        }
        const dt = clampNum((now - s.last) / 1000, 0.001, 0.033);
        s.last = now;
        const ax = (s.tx - s.x) * SPRING_K - s.vx * SPRING_DAMPING;
        const ay = (s.ty - s.y) * SPRING_K - s.vy * SPRING_DAMPING;
        s.vx += ax * dt;
        s.vy += ay * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const done =
          Math.abs(s.tx - s.x) < 0.08 &&
          Math.abs(s.ty - s.y) < 0.08 &&
          Math.abs(s.vx) < 0.5 &&
          Math.abs(s.vy) < 0.5;
        if (done) {
          s.x = s.tx;
          s.y = s.ty;
          s.vx = 0;
          s.vy = 0;
          applyTransform(s.x, s.y, 0, 0);
          return;
        }
        applyTransform(s.x, s.y, s.vx, s.vy);
        s.raf = requestAnimationFrame(tick);
      };
      s.raf = requestAnimationFrame(tick);
    }, [applyTransform]);

    useEffect(() => {
      const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const mqTrans = window.matchMedia("(prefers-reduced-transparency: reduce)");
      const sync = () => {
        reducedMotionRef.current = mqMotion.matches;
        if (mqMotion.matches) {
          const s = springRef.current;
          s.vx = 0;
          s.vy = 0;
          applyTransform(s.x, s.y, 0, 0);
        }
        setReducedTransparency(mqTrans.matches);
      };
      sync();
      mqMotion.addEventListener("change", sync);
      mqTrans.addEventListener("change", sync);
      return () => {
        mqMotion.removeEventListener("change", sync);
        mqTrans.removeEventListener("change", sync);
      };
    }, [applyTransform]);

    useLayoutEffect(() => {
      const el = lensRef.current;
      const parent =
        (backdrop ? (el?.closest(backdrop) as HTMLElement | null) : null) ??
        el?.parentElement;
      if (!el || !parent) return;

      const updateBounds = () => {
        const pw = parent.clientWidth;
        const ph = parent.clientHeight;
        if (!pw || !ph) return;
        const computedSide = clampNum(Math.round(pw * sizeFraction), 96, 320);
        if (size === undefined) {
          setAutoSide((prev) => (prev === computedSide ? prev : computedSide));
        }
        const effectiveW = Math.round(
          Math.max(48, (size ?? computedSide) * Math.max(0.4, aspectRatio)),
        );
        const effectiveH = Math.round(Math.max(48, size ?? computedSide));
        const maxX = Math.max(0, pw / 2 - effectiveW / 2 - VIEWPORT_PADDING);
        const maxY = Math.max(0, ph / 2 - effectiveH / 2 - VIEWPORT_PADDING);
        boundsRef.current = {
          minX: -maxX,
          maxX,
          minY: -maxY,
          maxY,
          cw: pw,
          ch: ph,
        };
        const s = springRef.current;
        if (!s.initialized) {
          s.initialized = true;
          const initPos = clampTarget(
            pw * initialFraction.x,
            ph * initialFraction.y,
          );
          s.x = s.tx = initPos.x;
          s.y = s.ty = initPos.y;
          applyTransform(s.x, s.y, 0, 0);
        } else {
          const clamped = clampTarget(s.tx, s.ty);
          s.tx = clamped.x;
          s.ty = clamped.y;
          s.x = clampNum(s.x, -maxX, maxX);
          s.y = clampNum(s.y, -maxY, maxY);
          applyTransform(s.x, s.y, s.vx, s.vy);
        }
      };

      updateBounds();
      const ro = new ResizeObserver(updateBounds);
      ro.observe(parent);
      return () => ro.disconnect();
    }, [
      aspectRatio,
      backdrop,
      applyTransform,
      clampTarget,
      initialFraction.x,
      initialFraction.y,
      size,
      sizeFraction,
    ]);

    useEffect(() => {
      if (!position) return;
      const clamped = clampTarget(position.x, position.y);
      springRef.current.tx = clamped.x;
      springRef.current.ty = clamped.y;
      springRef.current.initialized = true;
      wakeSpring();
    }, [clampTarget, position, wakeSpring]);

    useEffect(() => {
      const spring = springRef.current;
      return () => {
        if (spring.raf) cancelAnimationFrame(spring.raf);
      };
    }, []);

    const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e);
      if (!draggable || disabled || e.button !== 0) return;
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      const s = springRef.current;
      dragRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originTx: s.x,
        originTy: s.y,
      };
      setDragging(true);
    };

    const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      const next = clampTarget(
        drag.originTx + (e.clientX - drag.startX),
        drag.originTy + (e.clientY - drag.startY),
      );
      springRef.current.tx = next.x;
      springRef.current.ty = next.y;
      wakeSpring();
      onPositionChange?.(next);
    };

    const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      dragRef.current = null;
      setDragging(false);
      wakeSpring();
    };

    const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (!draggable || disabled) return;
      const stride = e.shiftKey ? keyboardStep * 3 : keyboardStep;
      const s = springRef.current;
      let nx = s.tx;
      let ny = s.ty;
      switch (e.key) {
        case "ArrowLeft":
          nx -= stride;
          break;
        case "ArrowRight":
          nx += stride;
          break;
        case "ArrowUp":
          ny -= stride;
          break;
        case "ArrowDown":
          ny += stride;
          break;
        case "Home":
          nx = defaultPosition?.x ?? boundsRef.current.cw * initialFraction.x;
          ny = defaultPosition?.y ?? boundsRef.current.ch * initialFraction.y;
          break;
        default:
          return;
      }
      e.preventDefault();
      const clamped = clampTarget(nx, ny);
      s.tx = clamped.x;
      s.ty = clamped.y;
      wakeSpring();
      onPositionChange?.(clamped);
    };

    const handleSize = Math.round(clampNum(Math.min(widthPx, heightPx) * 0.165, 20, 44));

    return (
      <div
        ref={setRefs}
        role="region"
        aria-roledescription="draggable refractive glass lens"
        aria-label={rest["aria-label"] ?? `Liquid glass lens (${variant})`}
        tabIndex={draggable && !disabled ? 0 : -1}
        data-glass-host=""
        data-glass-lens=""
        data-variant={variant}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={handleKeyDown}
        className={cn(
          "relative select-none outline-none will-change-transform",
          draggable && !disabled
            ? dragging
              ? "cursor-grabbing touch-none"
              : "cursor-grab touch-none"
            : "cursor-default",
          "focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black/40",
          className,
        )}
        style={
          {
            width: widthPx,
            height: heightPx,
            borderRadius: radiusPx,
            backgroundColor: reducedTransparency
              ? "rgba(28, 30, 36, 0.92)"
              : "transparent",
            border: reducedTransparency
              ? "1px solid rgba(255, 255, 255, 0.22)"
              : undefined,
            ...style,
          } as CSSProperties
        }
        {...rest}
      >
        <GlassLayer
          material="clear"
          variant={variant}
          presetOverrides={presetOverrides}
          tint={config.tint}
          backdrop={backdrop}
          cacheBackdrop={cacheBackdrop}
          live={live}
          pull={false}
          swell={false}
          disabled={disabled}
        />

        {children && (
          <div
            data-glass-skip=""
            className="relative z-10 h-full w-full pointer-events-none"
          >
            {children}
          </div>
        )}

        {handle && (
          <span
            data-glass-skip=""
            aria-hidden="true"
            className="pointer-events-none absolute z-20 rounded-full border border-white/35 bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_2px_8px_rgba(0,0,0,0.2)] transition-transform duration-150 motion-reduce:transition-none"
            style={{
              width: handleSize,
              height: handleSize,
              left: "60%",
              top: "62%",
              transform: dragging
                ? "translate(-50%, -50%) scale(0.92)"
                : "translate(-50%, -50%) scale(1)",
            }}
          />
        )}
      </div>
    );
  },
);

export default LiquidGlass;
