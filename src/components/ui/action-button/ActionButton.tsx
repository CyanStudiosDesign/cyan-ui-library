"use client";

import {
  forwardRef,
  isValidElement,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ElementType,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import type { SweepOptions } from "./ActionSweep";
import { useGlassTempo, type GlassTempo } from "@/lib/glass-tempo";
import { DEFAULT_GLASS_TINT } from "@/lib/glass-optics";
import { clamp, useReducedMotion } from "@/motion/wavy";
import { GlassLayer } from "@/lib/liquid-glass/glass-layer";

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
  onAction?: () => unknown;
  /** Runs on activation. Its return value drives the action if onAction is omitted. */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => unknown;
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
  /** Height 32, 40, 48 or 64 px. */
  size?: "sm" | "md" | "lg" | "xl";
  tempo?: GlassTempo;
  iconPosition?: "start" | "end";
  asChild?: boolean;
  pull?: boolean;
  tint?: number;
  /** Surface color for tinted glass. Defaults to the background class or style. */
  color?: string;
  /** Color of the tint while holding either part. */
  highlightColor?: string;
  refraction?: number;
  frost?: number;
  reflection?: number;
  smoothness?: number;
  wobble?: number;
  gap?: number;
  pendingAnnouncement?: ReactNode;
  focusableWhenDisabled?: boolean;
}

type Phase = "idle" | "merging" | "pending" | "success" | "error";

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

const SIZES = {
  sm: { h: 32, pad: 14, icon: 14, gap: 6, text: "text-xs" },
  md: { h: 40, pad: 18, icon: 16, gap: 8, text: "text-sm" },
  lg: { h: 48, pad: 22, icon: 18, gap: 8, text: "text-base" },
  xl: { h: 64, pad: 28, icon: 24, gap: 10, text: "text-lg" },
} as const;

const MERGE_HOLD = 360; // ms to finish merging before showing pending
const MIN_PENDING = 280; // ms pending is shown at least, so it never flashes
const SUCCESS_SETTLE = 740; // ms the success swell lasts

const SETTLE = "cubic-bezier(.2,.8,.2,1)";

function assignRef(
  ref: Ref<HTMLElement> | undefined,
  node: HTMLElement | null
) {
  if (typeof ref === "function") return ref(node);
  if (ref) ref.current = node;
}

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
function Crossfade({
  id,
  children,
  duration,
}: {
  id: string;
  children: ReactNode;
  duration: number;
}) {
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
  if (
    s.id !== id ||
    ((typeof children === "string" || typeof children === "number") &&
      s.cur !== children)
  )
    setS({ id, cur: children, prev: s.cur, n: s.n + 1 });
  else if (s.cur !== children && s.prev === null) setS({ ...s, cur: children });

  return (
    <span className="relative inline-flex items-center justify-center whitespace-nowrap">
      <span
        key={s.n}
        style={
          s.n > 0
            ? {
                animation: `gab-in ${duration}ms cubic-bezier(.2,.8,.2,1) both`,
              }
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
          style={{
            animation: `gab-out ${Math.min(140, Math.round(duration * 0.35))}ms cubic-bezier(.4,0,1,1) both`,
          }}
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
  HTMLElement,
  GlassActionButtonProps
>(function GlassActionButton(
  {
    children,
    onAction,
    onActionError,
    onClick,
    pendingLabel,
    successLabel,
    errorLabel,
    resetAfter = 0,
    resetKey,
    icon,
    sweep = false,
    material = "tinted",
    size = "md",
    tempo,
    iconPosition = "end",
    asChild = false,
    pull = true,
    tint = 0.6,
    color,
    highlightColor,
    // The glass engine bends by its own settings; taken here so it doesn't reach the DOM.
    refraction: _refraction,
    frost = 0,
    reflection = 1,
    smoothness = 0.5,
    wobble = 0.5,
    gap,
    pendingAnnouncement,
    focusableWhenDisabled = false,
    disabled,

    className,
    style,
    onPointerEnter,
    onPointerLeave,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onLostPointerCapture,
    onKeyDown,
    onKeyUp,
    onBlur,
    ...rest
  },
  forwardedRef
) {
  const { h, pad, icon: iconS, gap: iconGap, text } = SIZES[size];

  const [phase, setPhase] = useState<Phase>("idle");
  const [widths, setWidths] = useState<Record<LabelKey, number>>({
    idle: 0,
    pending: 0,
    success: 0,
    error: 0,
  });
  const [measured, setMeasured] = useState(false);
  const [holding, setHolding] = useState(false);
  // Counts successes: each one makes the glass swell once.
  const [landed, setLanded] = useState(0);
  const [fill, setFill] = useState(DEFAULT_GLASS_TINT);

  const child =
    asChild && isValidElement(children)
      ? (children as ReactElement<{
          children?: ReactNode;
          className?: string;
          style?: CSSProperties;
          ref?: Ref<HTMLElement>;
          onClick?: (event: React.MouseEvent<HTMLElement>) => unknown;
          onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
          onKeyUp?: React.KeyboardEventHandler<HTMLElement>;
          onBlur?: React.FocusEventHandler<HTMLElement>;
          disabled?: boolean;
          tabIndex?: number;
          type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
          "aria-disabled"?: React.AriaAttributes["aria-disabled"];
          "aria-label"?: string;
        }>)
      : null;
  const idleLabel = child ? child.props.children : children;
  const customClass = [className, child?.props.className]
    .filter(Boolean)
    .join(" ");
  const backgroundColor =
    color ?? child?.props.style?.backgroundColor ?? style?.backgroundColor;
  const ariaDisabled = rest["aria-disabled"] ?? child?.props["aria-disabled"];
  const blockedByProps =
    !!disabled ||
    !!child?.props.disabled ||
    ariaDisabled === true ||
    ariaDisabled === "true";
  const reduced = useReducedMotion();
  // Where a press began, so a drag does not count as a click.
  const start = useRef({ x: 0, y: 0 });
  const dragged = useRef(false);
  const duration = useGlassTempo(tempo);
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
  }

  useLayoutEffect(() => {
    latest.current = { onAction, onActionError, resetAfter, sweep };
  }, [onAction, onActionError, resetAfter, sweep]);

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  const childRef = child?.props.ref;
  const setChildRef = useCallback(
    (node: HTMLElement | null) => {
      setRefs(node);
      const cleanup = assignRef(childRef, node);
      if (cleanup)
        return () => {
          cleanup();
          setRefs(null);
        };
    },
    [childRef, setRefs]
  );

  /* ---------------------------- colour from class --------------------------- */

  useLayoutEffect(() => {
    const probe = probeRef.current;
    if (!probe) return;
    const read = () => {
      const bg = getComputedStyle(probe).backgroundColor;
      const transparent =
        !bg || bg === "transparent" || /rgba?\(.*[,/ ]\s*0\)$/.test(bg);
      setFill(transparent ? DEFAULT_GLASS_TINT : bg);
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => mo.disconnect();
  }, [customClass, backgroundColor]);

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
  }, [measure, idleLabel, pendingLabel, successLabel, errorLabel, size]);

  useEffect(() => {
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    Object.values(measureRefs.current).forEach((el) => el && ro.observe(el));
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => ro.disconnect();
  }, [measure]);

  /* -------------------------------- lifecycle ------------------------------- */

  useLayoutEffect(
    () => () => {
      run.current?.abort();
      run.current = null;
    },
    [resetKey]
  );

  const press = async (clickResult: unknown) => {
    if (run.current || phase === "success" || blockedByProps) return;
    const controller = new AbortController();
    const { signal } = controller;
    run.current = controller;

    setPhase("merging");

    const settled = Promise.all([
      clickResult,
      Promise.resolve().then(() =>
        signal.aborted ? undefined : latest.current.onAction?.()
      ),
    ]).then(
      () => ({ ok: true } as const),
      (error: unknown) => ({ ok: false, error } as const)
    );

    try {
      await wait(reduced ? 0 : MERGE_HOLD, signal);
      if (signal.aborted) return;
      setPhase("pending");

      const [result] = await Promise.all([
        settled,
        wait(reduced ? 0 : MIN_PENDING, signal),
      ]);
      if (signal.aborted) return;
      if (!result.ok) throw result.error;

      setPhase("success");
      setLanded((n) => n + 1);
      // Keep the post-action callback available while the viewport sweep is paused.
      const wave = latest.current.sweep;
      if (typeof wave === "object") await wave.change?.();
      await wait(reduced ? 0 : SUCCESS_SETTLE, signal);
      if (signal.aborted) return;

      const after = latest.current.resetAfter;
      if (after > 0) {
        await wait(after, signal);
        if (!signal.aborted) setPhase("idle");
      }
    } catch (error) {
      if (!signal.aborted) {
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

  // The engine leaves a quarter of the height between the body and the droplet.
  const idleBody = lw + pad * 2;
  const mergedW = pad + lw + iconGap + iconS + pad;
  const splitWidth = idleBody + (gap === undefined ? h * 0.25 : clamp(gap, 2, 32)) + h;
  const total = phase === "merging" || !merged ? splitWidth : mergedW;
  const bodyW = merged ? total : idleBody;

  const labelLeft = merged ? pad : 0;
  const labelW = merged ? lw : idleBody;
  const iconLeft =
    merged && phase !== "merging"
      ? pad + lw + iconGap + iconS / 2 - h / 2
      : total - h;

  const labelNode: ReactNode =
    labelKey === "pending"
      ? pendingLabel ?? idleLabel
      : labelKey === "success"
      ? successLabel ?? idleLabel
      : labelKey === "error"
      ? errorLabel ?? idleLabel
      : idleLabel;
  const moveT = "420ms cubic-bezier(.2,.8,.2,1)";
  const position = (left: number, width: number) =>
    iconPosition === "start" ? total - left - width : left;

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
      ? pendingAnnouncement ?? pendingLabel ?? idleLabel
      : phase === "success"
      ? successLabel ?? idleLabel
      : phase === "error"
      ? errorLabel ?? idleLabel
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

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    const wasDragged = dragged.current;
    dragged.current = false;
    const blockedPointer =
      event.detail !== 0 &&
      wasDragged;
    if (run.current || blocked || blockedByProps || blockedPointer) {
      event.preventDefault();
      return;
    }
    if (!onAction && !onClick && !child?.props.onClick) return;
    const tasks: unknown[] = [];
    try {
      tasks.push(child?.props.onClick?.(event));
      if (!event.defaultPrevented)
        tasks.push(onClick?.(event as React.MouseEvent<HTMLButtonElement>));
    } catch (error) {
      tasks.push(Promise.reject(error));
    }
    const clicks = Promise.all(tasks);
    if (event.defaultPrevented)
      void clicks.catch((error: unknown) => onActionError?.(error));
    else void press(clicks);
  };

  const rootProps = {
    ...rest,
    "data-phase": phase,
    "data-material": material,
    "data-glass-button": "",
    "aria-label":
      rest["aria-label"] ??
      child?.props["aria-label"] ??
      (typeof idleLabel === "string" ? idleLabel : undefined),
    "aria-busy": busy || rest["aria-busy"],
    "aria-disabled": blocked || blockedByProps || undefined,
    onClick: handleClick,
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      start.current = { x: e.clientX, y: e.clientY };
      dragged.current = false;
      if (e.button === 0 && !blockedByProps) setHolding(true);
      onPointerDown?.(e);
    },
    onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => {
      setHolding(false);
      dragged.current = Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 8;
      onPointerUp?.(e);
    },
    onPointerEnter,
    onPointerLeave: (e: React.PointerEvent<HTMLButtonElement>) => {
      setHolding(false);
      onPointerLeave?.(e);
    },
    onPointerMove,
    onPointerCancel: (e: React.PointerEvent<HTMLButtonElement>) => {
      setHolding(false);
      onPointerCancel?.(e);
    },
    onLostPointerCapture,
    onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      child?.props.onKeyDown?.(e);
      onKeyDown?.(e);
    },
    onKeyUp: (e: React.KeyboardEvent<HTMLButtonElement>) => {
      child?.props.onKeyUp?.(e);
      onKeyUp?.(e);
    },
    onBlur: (e: React.FocusEvent<HTMLButtonElement>) => {
      child?.props.onBlur?.(e);
      onBlur?.(e);
    },
    "data-glass-host": "",
    className: [
      "relative inline-block shrink-0 select-none rounded-full font-medium tracking-[-0.01em] text-white outline-none",
      "focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
      blockedByProps
        ? "cursor-not-allowed opacity-50"
        : blocked
        ? "cursor-default"
        : "cursor-pointer",
      pull && !blockedByProps ? "touch-none" : "",
      text,
      customClass,
    ].join(" "),
    style: {
      ...style,
      ...child?.props.style,
      // While held, tinted glass takes on the highlight colour, if one is given.
      backgroundColor:
        material === "clear"
          ? "transparent"
          : holding && highlightColor && !(phase === "pending" || phase === "success")
          ? `color-mix(in srgb, ${highlightColor} 56%, ${fill})`
          : fill,
      width: total,
      height: h,
      visibility: measured ? undefined : "hidden",
      transition: `width ${moveT}`,
      isolation: "isolate",
    } as CSSProperties,
  };

  const content = (
    <>
      <style>{`
            @keyframes gab-in{from{opacity:0;filter:blur(4px);transform:translateY(40%) scale(.95)}to{opacity:1;filter:blur(0);transform:none}}
            @keyframes gab-out{from{opacity:1;filter:blur(0);transform:scale(1)}to{opacity:0;filter:blur(4px);transform:scale(.68)}}
            @keyframes gab-spin{to{transform:rotate(360deg)}}
            @keyframes gab-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
          `}</style>
      <span
        ref={probeRef}
        aria-hidden
        className={customClass}
        style={{
          position: "absolute",
          width: 0,
          height: 0,
          visibility: "hidden",
          pointerEvents: "none",
          backgroundColor,
          border: 0,
          padding: 0,
        }}
      />

      <GlassLayer
        material={material}
        droplet={merged ? "merged" : "apart"}
        tint={material === "clear" ? clamp(tint) : undefined}
        blur={frost > 0 ? clamp(frost) * 12 : undefined}
        pull={pull}
        gap={gap === undefined ? undefined : clamp(gap, 2, 32)}
        smoothness={clamp(smoothness)}
        wobble={clamp(wobble)}
        swell={!blockedByProps}
        pulse={landed}
        pulseHold={0.6}
        optics={{ reflection: clamp(reflection) }}
      />

      {/* The label. */}
      <span
        className="pointer-events-none absolute top-0 flex items-center justify-center overflow-hidden"
        style={{
          left: position(labelLeft, labelW),
          width: labelW,
          height: h,
          transition: `left ${moveT}, width ${moveT}`,
        }}
      >
        <Crossfade id={labelKey} duration={duration}>
          {labelNode}
        </Crossfade>
      </span>

      {/* The droplet. It has to be a direct child of the button. */}
      <span
        aria-hidden
        data-glass-drop={iconPosition === "start" ? "start" : ""}
        className="pointer-events-none absolute top-0 flex items-center justify-center"
        style={{ left: position(iconLeft, h), width: h, height: h, transition: `left ${moveT}` }}
      >
        <span className="relative" style={{ width: iconS, height: iconS }}>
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

      {hiddenMeasure("idle", idleLabel)}
      {hiddenMeasure("pending", pendingLabel ?? idleLabel)}
      {hiddenMeasure("success", successLabel ?? idleLabel)}
      {hiddenMeasure("error", errorLabel ?? idleLabel)}
    </>
  );

  if (asChild && !child) return null;
  const ActionRoot = (child?.type ?? "button") as ElementType;
  const nativeButton = ActionRoot === "button";
  return (
    <>
      <ActionRoot
        {...child?.props}
        {...rootProps}
        key={child?.key}
        ref={child ? setChildRef : setRefs}
        type={
          rest.type ??
          child?.props.type ??
          (nativeButton ? "button" : undefined)
        }
        disabled={
          nativeButton ? blockedByProps && !focusableWhenDisabled : undefined
        }
        tabIndex={
          blockedByProps && !focusableWhenDisabled
            ? -1
            : rest.tabIndex ?? child?.props.tabIndex
        }
      >
        {content}
      </ActionRoot>

      <span role="status" className="sr-only">
        {announce}
      </span>
    </>
  );
});

export const ActionButton = GlassActionButton;
export type ActionButtonProps = GlassActionButtonProps;

export default GlassActionButton;
