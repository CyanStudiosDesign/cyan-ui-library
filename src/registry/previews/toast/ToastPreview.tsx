"use client";

import * as React from "react";
import { Toast, ToastVisibility } from "@/components/ui/toast";

export function ToastUncontrolledPreview() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <ToastVisibility />
    </div>
  );
}

export function ToastControlledPreview() {
  const [showToast, setShowToast] = React.useState(false);

  React.useEffect(() => {
    if (!showToast) return;

    const timeout = setTimeout(() => {
      setShowToast(false);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [showToast]);

  return (
    <div className="flex max-w-sm flex-col items-center gap-4 rounded-xl border border-border bg-surface p-6 shadow-sm mx-auto">
      <p className="text-center text-xs text-fg-muted">
        Trigger a toast programmatically.
      </p>

      <button
        type="button"
        onClick={() => setShowToast(true)}
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-fg-inverse transition-colors hover:bg-primary-hover"
      >
        Trigger Toast
      </button>

      {showToast && (
        <Toast
          toastMessage="Event has been created"
          toastDescription="Sunday, December 03, 2023 at 9:00 AM"
          actionLabel="Undo"
          onDismiss={() => setShowToast(false)}
          onAction={() => setShowToast(false)}
        />
      )}
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function ToastVariantsPreview() {
  const [showToast, setShowToast] = React.useState(false);

  return (
    <div className="flex flex-col gap-6 items-center w-full max-w-xs mx-auto">
      {/* Category 1: Standard Uncontrolled Self-Triggering Button */}
      <div className="flex flex-col items-center gap-2 w-full p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted mb-1">Self-Contained Trigger</span>
        <ToastVisibility />
      </div>

      {/* Category 2: Controlled Presentational Block Example */}
      <div className="flex flex-col items-center gap-2 w-full p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted mb-1">Manual State Control</span>
        <button 
          type="button"
          onClick={() => {
            setShowToast(true);
            setTimeout(() => setShowToast(false), 2000);
          }}
          className="px-4 py-2 bg-outline border border-border rounded-lg text-sm font-medium hover:bg-subtle transition-colors"
        >
          Fire Static Asset Banner
        </button>
        {showToast && (
          <Toast
            toastMessage="Event has been created"
            toastDescription="Sunday, December 03, 2023 at 9:00 AM"
            actionLabel="Undo"
            onDismiss={() => setShowToast(false)}
          onAction={() => setShowToast(false)}
          />
        )}
      </div>
    </div>
  );
}
