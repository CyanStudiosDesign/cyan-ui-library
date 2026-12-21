// ToastVisibility.tsx

"use client";

import { useEffect, useRef, useState } from "react";
import Toast from "../toast/Toast";

type ToastItem = {
  id: number;
  message: string;
  description: string;
};

const ToastVisibility = () => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastId = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const handleToast = () => {
    toastId.current += 1;

    const nextToast = {
      id: toastId.current,
      message: "Event has been created",
      description: "Sunday, December 03, 2023 at 9:00 AM",
    };

    setToasts((currentToasts) => [nextToast, ...currentToasts].slice(0, 3));

    const timerId = setTimeout(() => {
      setToasts((currentToasts) =>
        currentToasts.filter((toast) => toast.id !== nextToast.id),
      );
    }, 3000);

    timers.current.push(timerId);
  };

  useEffect(() => {
    const pendingTimers = timers.current;

    return () => {
      pendingTimers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="bg-[var(--color-canvas)]">
      <div className="">
        <button
          onClick={handleToast}
          className="
            flex items-center justify-center gap-[var(--spacing-4)]
            h-12 px-[var(--spacing-4)]
            rounded-[var(--radius-md)]
            bg-[var(--color-primary)]
            text-[var(--color-fg-inverse)]
            border border-[var(--color-border)]
            shadow-[var(--shadow-sm)]
            cursor-pointer
            focus-ring-visible
            transition-all duration-[var(--duration-base)]
          "
        >
          Click Me!
        </button>

        {toasts.map((toast, index) => (
          <Toast
            key={toast.id}
            toastMessage={toast.message}
            toastDescription={toast.description}
            actionLabel="Undo"
            stackIndex={index}
            onDismiss={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}
            onAction={() =>
              setToasts((currentToasts) =>
                currentToasts.filter((item) => item.id !== toast.id),
              )
            }
          />
        ))}
      </div>
    </div>
  );
};

export default ToastVisibility;
