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
    "A temporary notification popup block used to float global feedback status messages near the edge of the window frame before fading away automatically.",

  installation: {
    command: "cyan add toast",
    manual: [
      "Copy the toast presentation and visibility control files directly into your local components/ui/toast directory.",
      "Ensure your global design system variables define custom elevated overlay shadows and inverted text colors properly.",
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
      description: "A plug-and-play notification setup containing its own internal localized layout toggles and trigger button actions.",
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
        <ToastUi toastMessage="Environmental sync completed successfully!" />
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
      description: "The primary feedback text string displayed clearly inside the floating notification card frame track.",
    },
  ],
};