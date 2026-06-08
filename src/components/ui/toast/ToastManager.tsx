"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface Toast {
  id: number;
  title: string;
  description?: string;
  visible: boolean;
}

const MAX_VISIBLE = 3;
const Y_STEP = 8;
const SCALE_STEP = 0.05;

let toastCount = 0;

export default function ToastManager() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: number) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, visible: false } : t)),
    );
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 300);
  }, []);

  const addToast = () => {
    const id = ++toastCount;
    const newToast: Toast = {
      id,
      title: "Event has been created",
      description: "Sunday, December 03, 2023 at 9:00 AM",
      visible: false,
    };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, visible: true } : t)),
      );
    }, 10);

    const timer = setTimeout(() => dismiss(id), 4000);
    timers.current.set(id, timer);
  };

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout);
  }, []);

  return (
    <div className="bg-[var(--color-inverse)] h-screen w-full">
      <div className="p-[var(--spacing-8)]">
        <button
          onClick={addToast}
          className="
            rounded-[var(--radius-lg)]
            px-[var(--spacing-4)] h-12
            bg-zinc-400
            cursor-pointer
            text-[var(--color-fg-inverse)]
            border border-white/20
            hover:bg-zinc-700
            transition-colors duration-[var(--duration-fast)]
            focus-ring-visible
          "
        >
          Show Toast
        </button>
      </div>

      {/* Toast stack container */}
      <div
        className="fixed bottom-5 right-5 flex flex-col items-end"
        style={{ width: 360 }}
      >
        {toasts.map((toast, i) => {
          const fromTop = toasts.length - 1 - i;
          const isHidden = fromTop >= MAX_VISIBLE;

          const translateY = fromTop * Y_STEP;
          const scale = 1 - fromTop * SCALE_STEP;
          const opacity = isHidden ? 0 : fromTop === MAX_VISIBLE - 1 ? 0.6 : 1;

          return (
            <div
              key={toast.id}
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: "100%",
                zIndex: i + 1,
                transform: toast.visible
                  ? `translateY(-${translateY}px) scaleX(${scale})`
                  : `translateY(16px) scaleX(0.92)`,
                transformOrigin: "bottom center",
                opacity: toast.visible ? opacity : 0,
                transition:
                  "transform 0.35s cubic-bezier(0.21,1.02,0.73,1), opacity 0.3s ease",
                pointerEvents: fromTop === 0 ? "auto" : "none",
              }}
            >
              <div
                className="
                  bg-zinc-900
                  border border-white/10
                  rounded-[var(--radius-lg)]
                  p-[var(--spacing-4)]
                  flex items-center justify-between
                  gap-[var(--spacing-4)]
                  shadow-[var(--shadow-lg)]
                "
              >
                <div className="flex flex-col gap-[var(--spacing-1)]">
                  <span className="text-white text-[var(--text-sm)] font-medium">
                    {toast.title}
                  </span>
                  {toast.description && (
                    <span className="text-zinc-300 text-[var(--text-xs)]">
                      {toast.description}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => dismiss(toast.id)}
                  className="
                   text-white
                    text-[var(--text-xs)]
                    border border-white/20
                    rounded-[var(--radius-md)]
                    px-[var(--spacing-3)] py-[var(--spacing-1)]
                    hover:bg-zinc-700
                    transition-colors duration-[var(--duration-fast)]
                    whitespace-nowrap
                    cursor-pointer
                    focus-ring-visible
                  "
                >
                  Undo
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
