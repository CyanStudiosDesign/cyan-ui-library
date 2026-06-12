"use client";

import { useEffect, useState } from "react";
import ToastUi from "@/components/ui/toast/ToastUi";
import ToastVisibility from "@/components/ui/toast/ToastVisibility";

export function ToastUncontrolledPreview() {
  return <ToastVisibility />;
}

export function ToastControlledPreview() {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!showToast) return;

    const timeout = setTimeout(() => {
      setShowToast(false);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [showToast]);

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-xl border border-border bg-surface p-6 shadow-sm">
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
        <ToastUi toastMessage="Environmental sync completed successfully!" />
      )}
    </div>
  );
}