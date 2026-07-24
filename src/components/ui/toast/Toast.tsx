import { cn } from "@/lib/cn";

export interface ToastProps {
  toastMessage: string;
  toastDescription?: string;
  actionLabel?: string;
  onAction?: () => void;
  stackIndex?: number;
  className?: string;
}

const Toast = ({
  toastMessage,
  toastDescription,
  actionLabel,
  onAction,
  stackIndex = 0,
  className,
}: ToastProps) => {
  const offset = Math.min(stackIndex, 2);
  const isStacked = stackIndex > 0;

  return (
    <div
      role={stackIndex === 0 ? "status" : "presentation"}
      aria-live={stackIndex === 0 ? "polite" : undefined}
      aria-hidden={isStacked || undefined}
      className={cn(
        "fixed inset-x-0 top-4 z-[var(--z-toast)] mx-auto",
        "grid min-h-16 w-[calc(100vw-32px)] max-w-lg grid-cols-[minmax(0,1fr)_auto] items-center gap-4",
        "rounded-radius border border-white/15 bg-[color-mix(in_srgb,var(--color-canvas)_8%,black)] px-5 py-4 text-white shadow-lg",
        "cursor-default transition-all duration-200",
        isStacked && "pointer-events-none",
        className,
      )}
      style={{
        transform: `translateY(${offset * 18}px) scale(${1 - offset * 0.025})`,
        zIndex: `calc(var(--z-toast) - ${offset})`,
        opacity: stackIndex > 2 ? 0 : 1,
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
          className="focus-ring-visible rounded-radius bg-white px-3 py-2 text-sm font-medium leading-none text-black shadow-sm transition-colors hover:bg-white/90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default Toast;
