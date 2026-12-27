"use client";

import ToastVisibility from "./ToastVisibility";
import type { ToastPosition } from "./Toast";

export { ToastUncontrolledPreview, ToastControlledPreview } from "@/registry/previews/toast/ToastPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const position = (values.position || "bottom-right") as ToastPosition;
  const durationVal = Number(values.duration ?? "4000");
  const duration = durationVal > 0 ? durationVal : null;
  const dismissible = values.dismissible !== "false";
  const showProgress = values.showProgress !== "false";

  return (
    <div className="flex w-full justify-center">
      <ToastVisibility
        position={position}
        duration={duration}
        dismissible={dismissible}
        showProgress={showProgress}
      />
    </div>
  );
}
