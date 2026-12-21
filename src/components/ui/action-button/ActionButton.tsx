"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { SweepOptions } from "./ActionSweep";
import { moveGlassLight, resetGlassLight } from "@/lib/glass-light";
import light from "@/lib/GlassLight.module.css";
import styles from "./ActionButton.module.css";

export { SWEEP, type SweepFrom, type SweepOptions } from "./ActionSweep";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export interface GlassActionButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "onClick" | "children" | "color"
  > {
  /** The idle label, and the button's accessible name. */
  children: ReactNode;
  /** Runs on press; return a promise to stay pending until it settles. */
  onAction: () => unknown;
  /** Called when onAction throws; the button returns to idle. */
  onActionError?: (error: unknown) => void;
  /** Label while onAction runs. */
  pendingLabel?: ReactNode;
  /** Label after it succeeds. */
  successLabel?: ReactNode;
  /** Replaces the idle label after a failure, until the next press. */
  errorLabel?: ReactNode;
  /** ms before splitting off again after a success. 0 stays merged. */
  resetAfter?: number;
  /** Change it to return to idle: the droplet splits off again. */
  resetKey?: unknown;
  /** The droplet's idle icon. */
  icon?: ReactNode;
  /** Turns the page on a success. */
  sweep?: boolean | SweepOptions;
  /** tinted uses the element's background colour class; clear is a see-through version of it. */
  material?: "clear" | "tinted";
  /** Height 32, 40 or 48 px. */
  size?: "sm" | "md" | "lg";
}

type Phase = "idle" | "merging" | "pending" | "success" | "error";

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

const SIZES = {
  sm: { h: 32, pad: 14, icon: 14, gap: 6, text: "text-xs" },
  md: { h: 40, pad: 18, icon: 16, gap: 8, text: "text-sm" },
  lg: { h: 48, pad: 22, icon: 18, gap: 8, text: "text-base" },
} as const;

const IDLE_GAP = 10; // px between body and droplet
const MERGE_HOLD = 360; // ms the merged body stays lit before it turns pending
const MIN_PENDING = 280; // ms pending is shown at least, so it never flashes
const SUCCESS_LIT = 740; // ms the success swell lasts

const LIQUID = "linear(0, .46 20%, .88 41%, 1.055 61%, .985 83%, 1.005 93%, 1)"; // slight overshoot: the shapes wobble into place
const SETTLE = "cubic-bezier(.2,.8,.2,1)";

const DEFAULT_FILL = "color-mix(in srgb, var(--color-info, #397ee6) 72%, #10316b)";

function wait(duration: number, signal: AbortSignal): Promise<void> {
  if (signal.aborted || duration <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = setTimeout(finish, duration);
    function finish() {
      clearTimeout(timer);
      signal.removeEventListener("abort", finish);
      resolve();
    }
    signal.addEventListener("abort", finish, { once: true });
  });
}

/* -------------------------------------------------------------------------- */
/*  Small pieces                                                              */
/* -------------------------------------------------------------------------- */

/** Crossfades whenever `id` changes (label swap). */
function Crossfade({ id, children }: { id: string; children: ReactNode }) {
  const [s, setS] = useState<{
    id: string;
    cur: ReactNode;
    prev: ReactNode;
    n: number;
  }>({
    id,
    cur: children,
    prev: null,
    n: 0,
  });
  if (s.id !== id) setS({ id, cur: children, prev: s.cur, n: s.n + 1 });
  else if (s.cur !== children && s.prev === null) setS({ ...s, cur: children });

  return (
    <span className="relative inline-flex items-center justify-center whitespace-nowrap">
      <span
        key={s.n}
        style={
          s.n > 0
            ? { animation: "gab-in 420ms cubic-bezier(.2,.8,.2,1) both" }
            : undefined
        }
      >
        {s.cur}
      </span>
      {s.prev !== null && (
        <span
          key={`p${s.n}`}
          aria-hidden
          className="absolute inset-0 inline-flex items-center justify-center"
          style={{ animation: "gab-out 280ms cubic-bezier(.4,0,1,1) both" }}
          onAnimationEnd={() =>
            setS((x) => (x.prev !== null ? { ...x, prev: null } : x))
          }
        >
          {s.prev}
        </span>
      )}
    </span>
  );
}

const svgProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  width: "100%",
  height: "100%",
} as const;

const ArrowIcon = () => (
  <svg {...svgProps} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const Spinner = () => (
  <svg
    {...svgProps}
    aria-hidden
    style={{ animation: "gab-spin 800ms linear infinite" }}
  >
    <path d="M12 3a9 9 0 1 1-9 9" />
  </svg>
);

const Check = () => (
  <svg {...svgProps} strokeWidth={2.4} aria-hidden>
    <path
      d="M5 12.5l4.5 4.5L19 7.5"
      pathLength={1}
      strokeDasharray={1}
      style={{ animation: "gab-draw 480ms 140ms cubic-bezier(.4,0,.2,1) both" }}
    />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

type LabelKey = "idle" | "pending" | "success" | "error";

export const GlassActionButton = forwardRef<
  HTMLButtonElement,
  GlassActionButtonProps
>(function GlassActionButton(
  {
    children,
    onAction,
    onActionError,
    pendingLabel,
    successLabel,
    errorLabel,
    resetAfter = 0,
    resetKey,
    icon,
    sweep = false,
    material = "tinted",
    size = "md",
    className,
    style,
    onPointerEnter,
    onPointerLeave,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    ...rest
  },
  forwardedRef
) {
  const rawId = useId();
  const gooId = `gab-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { h, pad, icon: iconS, gap: iconGap, text } = SIZES[size];

  const [phase, setPhase] = useState<Phase>("idle");
  const [lit, setLit] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [widths, setWidths] = useState<Record<LabelKey, number>>({
    idle: 0,
    pending: 0,
    success: 0,
    error: 0,
  });
  const [measured, setMeasured] = useState(false);
  const [fill, setFill] = useState(DEFAULT_FILL);

  const probeRef = useRef<HTMLSpanElement>(null);
  const measureRefs = useRef<Record<LabelKey, HTMLSpanElement | null>>({
    idle: null,
    pending: null,
    success: null,
    error: null,
  });

  const run = useRef<AbortController | null>(null);
  const latest = useRef({ onAction, onActionError, resetAfter, sweep });
  const [previousKey, setPreviousKey] = useState({ value: resetKey });

  if (!Object.is(previousKey.value, resetKey)) {
    setPreviousKey({ value: resetKey });
    setPhase("idle");
    setLit(false);
    setHovered(false);
    setPressed(false);
  }

  useLayoutEffect(() => {
    latest.current = { onAction, onActionError, resetAfter, sweep };
  }, [onAction, onActionError, resetAfter, sweep]);

  const setRefs = useCallback(
    (node: HTMLButtonElement | null) => {
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  /* ---------------------------- colour from class --------------------------- */

  useLayoutEffect(() => {
    const probe = probeRef.current;
    if (!probe) return;
    const read = () => {
      const bg = getComputedStyle(probe).backgroundColor;
      const transparent =
        !bg || bg === "transparent" || /rgba?\(.*[,/ ]\s*0\)$/.test(bg);
      setFill(transparent ? DEFAULT_FILL : bg);
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => mo.disconnect();
  }, [className, style?.backgroundColor]);

  /* ------------------------------ label widths ------------------------------ */

  const measure = useCallback(() => {
    setWidths((prev) => {
      const next = { ...prev };
      let changed = false;
      (Object.keys(measureRefs.current) as LabelKey[]).forEach((k) => {
        const el = measureRefs.current[k];
        if (el && next[k] !== el.offsetWidth) {
          next[k] = el.offsetWidth;
          changed = true;
        }
      });
      return changed ? next : prev;
    });
    setMeasured(true);
  }, []);

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [measure, children, pendingLabel, successLabel, errorLabel, size]);

  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    Object.values(measureRefs.current).forEach((el) => el && ro.observe(el));
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => ro.disconnect();
  }, [measure]);

  /* -------------------------------- lifecycle ------------------------------- */

  useLayoutEffect(() => () => {
    run.current?.abort();
    run.current = null;
  }, [resetKey]);

  const press = async () => {
    if (run.current || phase === "success" || rest.disabled) return;
    const controller = new AbortController();
    const { signal } = controller;
    run.current = controller;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase("merging");
    setLit(true);

    const settled = Promise.resolve().then(() => {
      if (!signal.aborted) return latest.current.onAction();
    }).then(
      () => ({ ok: true } as const),
      (error: unknown) => ({ ok: false, error } as const),
    );

    try {
      await wait(reduced ? 0 : MERGE_HOLD, signal);
      if (signal.aborted) return;
      setLit(false);
      setPhase("pending");

      const [result] = await Promise.all([settled, wait(reduced ? 0 : MIN_PENDING, signal)]);
      if (signal.aborted) return;
      if (!result.ok) throw result.error;

      setPhase("success");
      setLit(true);
      // Keep the post-action callback available while the viewport sweep is paused.
      const wave = latest.current.sweep;
      if (typeof wave === "object") await wave.change?.();
      await wait(reduced ? 0 : SUCCESS_LIT, signal);
      if (signal.aborted) return;
      setLit(false);

      const after = latest.current.resetAfter;
      if (after > 0) {
        await wait(after, signal);
        if (!signal.aborted) setPhase("idle");
      }
    } catch (error) {
      if (!signal.aborted) {
        setLit(false);
        setPhase("error");
        latest.current.onActionError?.(error);
      }
    } finally {
      if (run.current === controller) run.current = null;
    }
  };

  /* -------------------------------- geometry -------------------------------- */

  const labelKey: LabelKey =
    phase === "pending"
      ? "pending"
      : phase === "success"
      ? "success"
      : phase === "error"
      ? "error"
      : "idle";
  const lw = widths[labelKey];
  const merged =
    phase === "merging" || phase === "pending" || phase === "success";
  const showHover = hovered && (phase === "idle" || phase === "error");

  const idleBody = lw + pad * 2;
  const mergedW = pad + lw + iconGap + iconS + pad;
  const splitWidth = idleBody + IDLE_GAP + h;
  const total = phase === "merging" ? splitWidth : merged ? mergedW : splitWidth;
  const bodyW = merged ? total : idleBody;
  const dropX = phase === "merging" ? total - h - 5 : merged ? total - h : idleBody + IDLE_GAP;

  const labelLeft = merged ? pad : 0;
  const labelW = merged ? lw : idleBody;
  const iconLeft = merged && phase !== "merging" ? pad + lw + iconGap + iconS / 2 - h / 2 : dropX;

  const labelNode: ReactNode =
    labelKey === "pending"
      ? pendingLabel ?? children
      : labelKey === "success"
      ? successLabel ?? children
      : labelKey === "error"
      ? errorLabel ?? children
      : children;

  const moveT = `${phase === "merging" ? MERGE_HOLD : 560}ms ${LIQUID}`;
  const dropFade = {
    opacity: merged ? 0 : 1,
    transition: `left ${moveT}, width ${moveT}, opacity 190ms ease${phase === "merging" ? " 110ms" : ""}`,
  };
  const shape = (left: number, width: number, inset = 0): CSSProperties => ({
    position: "absolute",
    top: inset,
    height: h - inset * 2,
    left: left + inset,
    width: Math.max(width - inset * 2, 0),
    borderRadius: 9999,
    transition: `left ${moveT}, width ${moveT}`,
  });

  const fillBg = `linear-gradient(180deg, color-mix(in srgb, ${fill} 82%, white) 0%, ${fill} 55%, color-mix(in srgb, ${fill} 88%, black) 100%)`;
  const litColor = `color-mix(in oklab, ${fill} 52%, #67e8f9)`;
  const gooFilter = merged ? `url(#${gooId})` : undefined;
  const scale = pressed ? 0.965 : showHover ? 1.045 : 1;

  const iconLayer = (visible: boolean): CSSProperties => ({
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    opacity: visible ? 1 : 0,
    filter: visible ? "blur(0)" : "blur(3px)",
    transform: visible ? "scale(1)" : "scale(.5)",
    transition:
      "opacity 260ms ease, filter 260ms ease, transform 360ms cubic-bezier(.34,1.56,.64,1)",
  });

  const announce =
    phase === "pending"
      ? pendingLabel ?? children
      : phase === "success"
      ? successLabel ?? children
      : phase === "error"
      ? errorLabel ?? children
      : null;
  const busy = phase === "merging" || phase === "pending";
  const blocked = busy || phase === "success";

  const hiddenMeasure = (k: LabelKey, node: ReactNode) => (
    <span
      ref={(el) => {
        measureRefs.current[k] = el;
      }}
      aria-hidden
      className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap"
    >
      {node}
    </span>
  );

  return (
    <>
      <button
        {...rest}
        ref={setRefs}
        type={rest.type ?? "button"}
        data-phase={phase}
        aria-label={rest["aria-label"] ?? (typeof children === "string" ? children : undefined)}
        aria-busy={busy || undefined}
        aria-disabled={blocked || rest.disabled || undefined}
        onClick={(event) => {
          if (blocked || rest.disabled) event.preventDefault();
          else void press();
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            setHovered(true);
            moveGlassLight(e.currentTarget, e);
          }
          onPointerEnter?.(e);
        }}
        onPointerLeave={(e) => {
          resetGlassLight(e.currentTarget);
          setHovered(false);
          setPressed(false);
          onPointerLeave?.(e);
        }}
        onPointerMove={(e) => {
          if (!rest.disabled) moveGlassLight(e.currentTarget, e);
          onPointerMove?.(e);
        }}
        onPointerDown={(e) => {
          if (!blocked) setPressed(true);
          onPointerDown?.(e);
        }}
        onPointerUp={(e) => {
          setPressed(false);
          onPointerUp?.(e);
        }}
        onPointerCancel={(e) => {
          resetGlassLight(e.currentTarget);
          setPressed(false);
          onPointerCancel?.(e);
        }}
        className={[
          "relative inline-block shrink-0 select-none rounded-full font-medium tracking-[-0.01em] text-white outline-none",
          "focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
          "disabled:cursor-not-allowed disabled:opacity-50 [&[aria-disabled=true]]:cursor-default",
          blocked ? "cursor-default" : "cursor-pointer",
          styles.action,
          text,
          className ?? "",
        ].join(" ")}
        style={{
          ...style,
          // the colour class is only read (via the probe); the goo layers paint it
          backgroundColor: "transparent",
          width: total,
          height: h,
          opacity: measured ? undefined : 0,
          transform: `scale(${scale})`,
          transition: `width ${moveT.replace(
            LIQUID,
            SETTLE
          )}, transform 450ms cubic-bezier(.34,1.56,.64,1)`,
          isolation: "isolate",
        }}
      >
        <style>{`
            @keyframes gab-in{from{opacity:0;filter:blur(4px);transform:translateY(40%) scale(.95)}to{opacity:1;filter:blur(0);transform:none}}
            @keyframes gab-out{from{opacity:1;filter:blur(0);transform:none}to{opacity:0;filter:blur(4px);transform:translateY(-40%) scale(.95)}}
            @keyframes gab-spin{to{transform:rotate(360deg)}}
            @keyframes gab-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
          `}</style>

        {/* gooey merge filter + colour probe (reads the bg-* class) */}
        <svg
          aria-hidden
          focusable="false"
          width="0"
          height="0"
          style={{ position: "absolute", pointerEvents: "none" }}
        >
          <filter
            id={gooId}
            x="-25%"
            y="-90%"
            width="150%"
            height="280%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={h * 0.12}
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 14 -6"
            />
          </filter>
        </svg>
        <span
          ref={probeRef}
          aria-hidden
          className={className}
          style={{
            position: "absolute",
            width: 0,
            height: 0,
            visibility: "hidden",
            pointerEvents: "none",
            backgroundColor: style?.backgroundColor,
            border: 0,
            padding: 0,
          }}
        />

        <span aria-hidden className="pointer-events-none absolute inset-0">
          {material === "clear" && (
            <span className="absolute inset-0">
              <span style={{ ...shape(0, bodyW), backdropFilter: "blur(9px) saturate(1.45)" }} />
              <span style={{ ...shape(dropX, h), backdropFilter: "blur(9px) saturate(1.45)", opacity: merged ? 0 : 1 }} />
            </span>
          )}
          {/* rim + shadow (goo) */}
          <span
            className="absolute inset-0"
            style={{
              filter: `${gooFilter ?? ""} drop-shadow(0 8px 14px rgb(0 0 0 / .32))`,
              opacity: material === "clear" ? 0.78 : 1,
            }}
          >
            <span
              style={{
                ...shape(0, bodyW),
                background: "rgb(255 255 255 / .34)",
              }}
            />
            <span
              style={{
                ...shape(dropX, h),
                ...dropFade,
                background: "rgb(255 255 255 / .34)",
              }}
            />
          </span>

          {/* fill (goo) */}
          <span
            className="absolute inset-0"
            style={{
              filter: gooFilter,
              opacity: material === "clear" ? 0.78 : 1,
            }}
          >
            <span style={{ ...shape(0, bodyW, 1), background: fillBg }} />
            <span style={{ ...shape(dropX, h, 1), ...dropFade, background: fillBg }} />
          </span>

          {/* lit from the middle, as on a press */}
          <span
            style={{
              ...shape(0, bodyW, 1),
              background: `radial-gradient(ellipse 70% 120% at 50% 55%, ${litColor} 0%, color-mix(in oklab, ${fill} 70%, ${litColor}) 70%, ${fill} 100%)`,
              opacity: lit && merged ? 1 : 0,
              transition: `left ${moveT}, width ${moveT}, opacity ${
                lit ? 220 : 700
              }ms ease`,
            }}
          />

          <span style={shape(0, bodyW, 1)}>
            <span className={`${light.reflection} inset-0`} style={{ "--cyan-glass-offset": "1px" } as CSSProperties} />
          </span>
          <span style={{ ...shape(dropX, h, 1), ...dropFade }}>
            <span className={`${light.reflection} inset-0`} style={{ "--cyan-glass-offset": `${dropX + 1}px` } as CSSProperties} />
          </span>

          {/* top sheen */}
          <span
            style={{
              ...shape(0, bodyW, 1),
              background:
                "linear-gradient(180deg, rgb(255 255 255 / .26) 0%, rgb(255 255 255 / 0) 52%)",
            }}
          />
          <span
            style={{
              ...shape(dropX, h, 1),
              background:
                "linear-gradient(180deg, rgb(255 255 255 / .26) 0%, rgb(255 255 255 / 0) 52%)",
              ...dropFade,
            }}
          />
        </span>

        {/* label */}
        <span
          className="absolute top-0 flex items-center justify-center"
          style={{
            left: labelLeft,
            width: labelW,
            height: h,
            transition: `left ${moveT}, width ${moveT}`,
          }}
        >
          <Crossfade id={labelKey}>{labelNode}</Crossfade>
        </span>

        {/* droplet icon / spinner / check */}
        <span
          aria-hidden
          className="absolute top-0"
          style={{
            left: iconLeft,
            width: h,
            height: h,
            transition: `left ${moveT}`,
          }}
        >
          <span
            className="absolute left-1/2 top-1/2"
            style={{
              width: iconS,
              height: iconS,
              transform: "translate(-50%,-50%)",
            }}
          >
            <span
              style={iconLayer(
                phase === "idle" || phase === "merging" || phase === "error"
              )}
            >
              {icon ?? <ArrowIcon />}
            </span>
            <span style={iconLayer(phase === "pending")}>
              <Spinner />
            </span>
            <span style={iconLayer(phase === "success")}>
              {phase === "success" && <Check />}
            </span>
          </span>
        </span>

        {hiddenMeasure("idle", children)}
        {hiddenMeasure("pending", pendingLabel ?? children)}
        {hiddenMeasure("success", successLabel ?? children)}
        {hiddenMeasure("error", errorLabel ?? children)}
      </button>

      <span role="status" className="sr-only">
        {announce}
      </span>
    </>
  );
});

export const ActionButton = GlassActionButton;
export type ActionButtonProps = GlassActionButtonProps;

export default GlassActionButton;
