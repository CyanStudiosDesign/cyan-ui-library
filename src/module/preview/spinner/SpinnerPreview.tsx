"use client";

import Spinner from "@/components/ui/spinner/Spinner";

export function SpinnerDefaultPreview() {
  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center justify-center p-6 bg-surface border border-border rounded-xl shadow-sm">
        <Spinner size="lg" label="Syncing database cores..." />
      </div>
    </div>
  );
}

export function SpinnerCustomIconPreview() {
  return (
    <div className="w-full max-w-xs">
      <div className="flex flex-col items-center gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">
          Custom Engine Core
        </span>

        <Spinner
          size={40}
          speed="fast"
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
            </svg>
          }
        />
      </div>
    </div>
  );
}

export function SpinnerSizesPreview() {
  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center justify-center gap-6 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </div>
    </div>
  );
}
