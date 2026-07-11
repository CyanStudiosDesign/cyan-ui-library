import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import ToastVisibility from "@/components/ui/toast/ToastVisibility";

export default function ToastDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <ToastVisibility />
    </div>
  );
}`;

export const toastDoc: ComponentDoc = {
  slug: "toast",
  title: "Toast",
  description:
    "A temporary notification popup block used to float global feedback status messages near the edge of the window frame, with optional action controls and stacked overlay states.",

  installation: {
    command: "cyan add toast",
    manual: [
      "Copy the toast presentation and visibility control files directly into your local components/ui/toast directory.",
      "Ensure your global design system variables define elevated overlay shadows, semantic z-index layers, and inverted text colors properly.",
    ],
  },

  usage: {
    importCode: `import ToastUi from "@/components/ui/toast/ToastUi";\nimport ToastVisibility from "@/components/ui/toast/ToastVisibility";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "toast-uncontrolled",
      title: "Self-Contained Uncontrolled Trigger",
      description: "A plug-and-play notification setup containing its own internal queue, auto-dismiss timers, and stacked overlay presentation.",
      previewKey: "toast-uncontrolled",
      code: `import ToastVisibility from "@/components/ui/toast/ToastVisibility";

export default function ToastUncontrolledDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <ToastVisibility />
    </div>
  );
}`,
    },
    {
      id: "toast-controlled",
      title: "Programmatic Controlled Framework",
      description: "Demonstrates how to manually track visibility timers and dispatch messages programmatically from state variables.",
      previewKey: "toast-controlled",
      code: `import * as React from "react";
import ToastUi from "@/components/ui/toast/ToastUi";

export default function ToastControlledDemo() {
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
        <ToastUi
          toastMessage="Event has been created"
          toastDescription="Sunday, December 03, 2023 at 9:00 AM"
          actionLabel="Undo"
          onAction={() => setShowToast(false)}
        />
      )}
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "ToastUi.toastMessage",
      type: "string",
      description: "The primary feedback text string displayed clearly inside the floating notification surface.",
    },
    {
      name: "ToastUi.toastDescription",
      type: "string",
      description: "Optional secondary line shown below the primary feedback message.",
    },
    {
      name: "ToastUi.actionLabel",
      type: "string",
      description: "Optional label for the action button rendered on the right side of the toast.",
    },
    {
      name: "ToastUi.stackIndex",
      type: "number",
      description: "Controls the visual offset and layering when multiple toasts are rendered as an overlay stack.",
    },
  ],
};
