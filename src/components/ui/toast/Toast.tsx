"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

export interface ToastProps {
  toastMessage: string;
  toastDescription?: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  swipeToDismiss?: boolean;
  stackIndex?: number;
  className?: string;
}

const Toast = ({
  toastMessage,
  toastDescription,
  actionLabel,
  onAction,
  onDismiss,
  swipeToDismiss = true,
  stackIndex = 0,
  className,
}: ToastProps) => {
  const offset = Math.min(stackIndex, 2);
  const isStacked = stackIndex > 0;

  const [offsets, setOffsets] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const gesture = useRef<{ id: number; x: number; y: number; time: number; axis?: "x" | "y" }>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => () => {
    if (exitTimer.current !== null) clearTimeout(exitTimer.current);
  }, []);

  function dismiss(x: number, y: number) {
    if (exitTimer.current !== null) return;
    setExiting(true);
    setOffsets({ x, y });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    exitTimer.current = setTimeout(() => {
      setDismissed(true);
      onDismiss?.();
    }, reduced ? 0 : 220);
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!swipeToDismiss || isStacked || exiting || !event.isPrimary || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("button, a, input")) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function dragPosition(event: PointerEvent<HTMLDivElement>) {
    const active = gesture.current;
    if (active?.id !== event.pointerId) return;
    const x = event.clientX - active.x;
    const y = event.clientY - active.y;
    if (!active.axis && Math.hypot(x, y) >= 6) active.axis = Math.abs(x) > Math.abs(y) ? "x" : "y";
    return { x: active.axis === "x" ? x : 0, y: active.axis === "y" ? Math.min(y, 0) : 0 };
  }

  function end(event: PointerEvent<HTMLDivElement>, canceled = false) {
    const active = gesture.current;
    const position = dragPosition(event);
    if (!active || !position) return;
    gesture.current = null;
    setDragging(false);
    const distance = Math.hypot(position.x, position.y);
    const threshold = Math.min(event.currentTarget.offsetWidth * 0.26, 96);
    const flick = distance >= 28 && distance / Math.max(1, event.timeStamp - active.time) > 0.55;
    if (!canceled && (distance >= (position.y ? 52 : threshold) || flick)) {
      dismiss(position.x ? Math.sign(position.x) * window.innerWidth : 0, position.y ? -event.currentTarget.offsetHeight - 32 : 0);
    } else {
      setOffsets({ x: 0, y: 0 });
    }
  }

  if (dismissed) return null;

  return (
    <div
      tabIndex={swipeToDismiss && !isStacked ? 0 : undefined}
      onKeyDown={(event) => {
        if (event.key === "Escape" && swipeToDismiss && !isStacked) dismiss(0, -event.currentTarget.offsetHeight - 32);
      }}
      onPointerDown={start}
      onPointerMove={(event) => {
        const position = dragPosition(event);
        if (position) setOffsets(position);
      }}
      onPointerUp={(event) => end(event)}
      onPointerCancel={(event) => end(event, true)}
      onLostPointerCapture={(event) => end(event, true)}
      role={stackIndex === 0 ? "status" : "presentation"}
      aria-live={stackIndex === 0 ? "polite" : undefined}
      aria-hidden={isStacked || undefined}
      className={cn(
        "fixed inset-x-0 top-4 z-[var(--z-toast)] mx-auto",
        "grid min-h-16 w-[calc(100vw-32px)] max-w-lg grid-cols-[minmax(0,1fr)_auto] items-center gap-4",
        "rounded-radius border border-white/15 bg-[color-mix(in_srgb,var(--color-canvas)_8%,black)] px-5 py-4 text-white shadow-lg",
        "focus-ring-visible motion-reduce:transition-none",
        dragging ? "cursor-grabbing transition-none" : "transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(.22,1.25,.42,1)]",
        swipeToDismiss && !isStacked && "touch-none select-none cursor-grab",
        isStacked && "pointer-events-none",
        className,
      )}
      style={{
        transform: `translate3d(${offsets.x}px, ${offset * 18 + offsets.y}px, 0) scale(${1 - offset * 0.025})`,
        zIndex: `calc(var(--z-toast) - ${offset})`,
        opacity: stackIndex > 2 || exiting ? 0 : Math.max(0.45, 1 - Math.hypot(offsets.x, offsets.y) / 300),
      }}
    >
      <div className="min-w-0">
        <div className="truncate text-sm font-medium leading-tight text-white">
          {toastMessage}
        </div>
        {toastDescription && (
          <div className="mt-1.5 truncate text-sm leading-tight text-white/85">
            {toastDescription}
          </div>
        )}
      </div>

      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          tabIndex={isStacked ? -1 : undefined}
          className="focus-ring-visible rounded-radius bg-white px-3 py-2 text-sm font-medium leading-none text-black shadow-sm transition-colors hover:bg-white/90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default Toast;
