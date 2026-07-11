import { cn } from "@/lib/utils";

interface ToastProps {
  toastMessage: string;
  toastDescription?: string;
  actionLabel?: string;
  onAction?: () => void;
  stackIndex?: number;
  className?: string;
}

const ToastUi = ({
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
        "fixed right-4 top-6 z-[var(--z-toast)]",
        "grid min-h-24 w-[calc(100vw-32px)] max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-6",
        "rounded-lg border border-white/15 bg-[color-mix(in_srgb,var(--color-canvas)_8%,black)] px-8 py-6 text-white shadow-lg",
        "cursor-default transition-all duration-200 sm:right-8",
        isStacked && "pointer-events-none",
        className,
      )}
      style={{
        transform: `translateY(${offset * 24}px) scale(${1 - offset * 0.025})`,
        zIndex: `calc(var(--z-toast) - ${offset})`,
        opacity: stackIndex > 2 ? 0 : 1,
      }}
    >
      <div className="min-w-0">
        <div className="truncate text-lg font-medium leading-tight text-white">
          {toastMessage}
        </div>
        {toastDescription && (
          <div className="mt-2 truncate text-lg leading-tight text-white/90">
            {toastDescription}
          </div>
        )}
      </div>

      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="focus-ring-visible rounded-md bg-white px-4 py-3 text-base font-medium leading-none text-black shadow-sm transition-colors hover:bg-white/90"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default ToastUi;
