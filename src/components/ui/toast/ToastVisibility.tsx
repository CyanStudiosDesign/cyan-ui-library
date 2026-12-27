"use client";

import { useRef, useState } from "react";
import Toast, { type ToastPosition } from "../toast/Toast";

type ToastItem = {
  id: number;
  message: string;
  description: string;
};

export type ToastVisibilityProps = {
  position?: ToastPosition;
  duration?: number | null;
  dismissible?: boolean;
  showProgress?: boolean;
};

const ToastVisibility = ({
  position = "bottom-right",
  duration = 4000,
  dismissible = true,
  showProgress = true,
}: ToastVisibilityProps) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hovered, setHovered] = useState(false);
  const toastId = useRef(0);

  const handleToast = () => {
    toastId.current += 1;

    const nextToast = {
      id: toastId.current,
      message: `Notification #${toastId.current}`,
      description: "Hover stack to expand or swipe to dismiss",
    };

    setToasts((currentToasts) => [nextToast, ...currentToasts].slice(0, 4));
  };

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={handleToast}
        className="flex items-center justify-center h-10 px-4 rounded-radius bg-primary text-fg-inverse text-sm font-medium border border-border shadow-sm cursor-pointer focus-ring-visible transition-colors hover:bg-primary-hover"
      >
        Push Toast
      </button>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {toasts.map((toast, index) => (
          <Toast
            key={toast.id}
            toastMessage={toast.message}
            toastDescription={toast.description}
            actionLabel="Undo"
            position={position}
            duration={duration}
            dismissible={dismissible}
            showProgress={showProgress}
            paused={hovered}
            expanded={hovered}
            stackIndex={index}
            onDismiss={() =>
              setToasts((current) =>
                current.filter((item) => item.id !== toast.id),
              )
            }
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
