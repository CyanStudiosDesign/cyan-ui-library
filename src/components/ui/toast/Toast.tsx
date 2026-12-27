"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToastProps {
  toastMessage: string;
  toastDescription?: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  swipeToDismiss?: boolean;
  dismissible?: boolean;
  duration?: number | null;
  showProgress?: boolean;
  paused?: boolean;
  position?: ToastPosition;
  stackIndex?: number;
  expanded?: boolean;
  className?: string;
}

const POSITION_CLASSES: Record<ToastPosition, string> = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
};

const Toast = ({
  toastMessage,
  toastDescription,
  actionLabel,
  onAction,
  onDismiss,
  swipeToDismiss = true,
  dismissible = true,
  duration = 4000,
  showProgress = true,
  paused = false,
  position = "bottom-right",
  stackIndex = 0,
  expanded = false,
  className,
}: ToastProps) => {
  const isTop = position.startsWith("top");
  const offset = Math.min(stackIndex, 3);
  const isStacked = stackIndex > 0 && !expanded;

  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [entered, setEntered] = useState(false);
  const [offsets, setOffsets] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(1);

  const gesture = useRef<{
    id: number;
    x: number;
    y: number;
    time: number;
    axis?: "x" | "y";
  }>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout>>(null);
  const remainingRef = useRef(
    duration && duration > 0 ? duration : 0,
  );
  const lastTickRef = useRef<number>(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(
    () => () => {
      if (exitTimer.current !== null) clearTimeout(exitTimer.current);
    },
    [],
  );

  function dismiss(x = 0, y = isTop ? -36 : 36) {
    if (exitTimer.current !== null) return;
    setExiting(true);
    setOffsets({ x, y });
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    exitTimer.current = setTimeout(
      () => {
        setDismissed(true);
        onDismiss?.();
      },
      reduced ? 0 : 220,
    );
  }

  useEffect(() => {
    if (!duration || duration <= 0 || exiting || dismissed) return;
    if (paused) return;

    lastTickRef.current = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const dt = now - lastTickRef.current;
      lastTickRef.current = now;
      remainingRef.current = Math.max(0, remainingRef.current - dt);
      setProgress(remainingRef.current / duration);

      if (remainingRef.current <= 0) {
        dismiss(0, isTop ? -36 : 36);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, paused, exiting, dismissed, isTop]);

  function start(event: PointerEvent<HTMLDivElement>) {
    if (
      !swipeToDismiss ||
      isStacked ||
      exiting ||
      !event.isPrimary ||
      event.button !== 0
    )
      return;
    if (event.target instanceof Element && event.target.closest("button, a, input"))
      return;
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function dragPosition(event: PointerEvent<HTMLDivElement>) {
    const active = gesture.current;
    if (active?.id !== event.pointerId) return;
    const x = event.clientX - active.x;
    const y = event.clientY - active.y;
    if (!active.axis && Math.hypot(x, y) >= 6) {
      active.axis = Math.abs(x) > Math.abs(y) ? "x" : "y";
    }
    return {
      x: active.axis === "x" ? x : 0,
      y: active.axis === "y" ? (isTop ? Math.min(y, 0) : Math.max(y, 0)) : 0,
    };
  }

  function end(event: PointerEvent<HTMLDivElement>, canceled = false) {
    const active = gesture.current;
    const positionDelta = dragPosition(event);
    if (!active || !positionDelta) return;
    gesture.current = null;
    setDragging(false);
    const distance = Math.hypot(positionDelta.x, positionDelta.y);
    const threshold = Math.min(event.currentTarget.offsetWidth * 0.26, 96);
    const flick =
      distance >= 28 &&
      distance / Math.max(1, event.timeStamp - active.time) > 0.55;
    if (!canceled && (distance >= (positionDelta.y ? 52 : threshold) || flick)) {
      dismiss(
        positionDelta.x ? Math.sign(positionDelta.x) * window.innerWidth : 0,
        positionDelta.y
          ? (isTop ? -1 : 1) * (event.currentTarget.offsetHeight + 32)
          : 0,
      );
    } else {
      setOffsets({ x: 0, y: 0 });
    }
  }

  if (dismissed || !mounted) return null;

  const stackY = expanded
    ? (isTop ? 1 : -1) * stackIndex * 82
    : (isTop ? 1 : -1) * offset * 12;
  const enterY = !entered ? (isTop ? -28 : 28) : 0;
  const scale = !entered
    ? 0.94
    : expanded
      ? 1
      : 1 - offset * 0.05;
  const computedOpacity = !entered
    ? 0
    : exiting
      ? 0
      : !expanded && stackIndex > 2
        ? 0
        : expanded
          ? 1
          : Math.max(0.45, 1 - offset * 0.16 - Math.hypot(offsets.x, offsets.y) / 300);

  return createPortal(
    <div
      tabIndex={swipeToDismiss && !isStacked ? 0 : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && swipeToDismiss && !isStacked) {
          dismiss(0, (isTop ? -1 : 1) * (event.currentTarget.offsetHeight + 32));
        }
      }}
      onPointerDown={start}
      onPointerMove={(event) => {
        const positionDelta = dragPosition(event);
        if (positionDelta) setOffsets(positionDelta);
      }}
      onPointerUp={(event) => end(event)}
      onPointerCancel={(event) => end(event, true)}
      onLostPointerCapture={(event) => end(event, true)}
      role={stackIndex === 0 ? "status" : "presentation"}
      aria-live={stackIndex === 0 ? "polite" : undefined}
      aria-hidden={isStacked || undefined}
      className={cn(
        "fixed z-[9999] overflow-hidden",
        POSITION_CLASSES[position],
        "grid min-h-16 w-[calc(100vw-32px)] max-w-sm grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
        "rounded-radius border border-white/15 bg-[color-mix(in_srgb,var(--color-canvas)_8%,black)] px-4 py-3.5 text-white shadow-lg",
        "focus-ring-visible motion-reduce:transition-none will-change-transform",
        dragging
          ? "cursor-grabbing transition-none"
          : "transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        swipeToDismiss && !isStacked && "touch-none select-none cursor-grab",
        isStacked && "pointer-events-none",
        className,
      )}
      style={{
        transform: `translate3d(${offsets.x}px, ${stackY + enterY + offsets.y}px, 0) scale(${scale})`,
        zIndex: 9999 - stackIndex,
        opacity: computedOpacity,
      }}
    >
      <div className="min-w-0">
        <div className="truncate text-sm font-medium leading-tight text-white">
          {toastMessage}
        </div>
        {toastDescription && (
          <div className="mt-1 truncate text-xs leading-tight text-white/75">
            {toastDescription}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            tabIndex={isStacked ? -1 : undefined}
            className="focus-ring-visible rounded-radius bg-white px-2.5 py-1.5 text-xs font-medium leading-none text-black shadow-sm transition-colors hover:bg-white/90"
          >
            {actionLabel}
          </button>
        )}
        {dismissible && (
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => dismiss()}
            tabIndex={isStacked ? -1 : undefined}
            className="focus-ring-visible rounded-radius p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {showProgress && duration && duration > 0 ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10"
        >
          <div
            className="h-full bg-white/70 origin-left"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      ) : null}
    </div>,
    document.body,
  );
};

export default Toast;
