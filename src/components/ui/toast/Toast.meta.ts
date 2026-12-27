import type { ComponentMeta } from "@/registry/types";

export const toastMeta: ComponentMeta = {
  "slug": "toast",
  "title": "Toast",
  "category": "feedback",
  "description": "A temporary notification popup block used to float global feedback status messages near the edge of the window frame, with optional action controls and stacked overlay states.",
  "installation": {
    "command": "cyan ui toast",
    "manual": [
      "Copy the toast presentation and visibility control files directly into your local components/ui/toast directory.",
      "Ensure your global design system variables define elevated overlay shadows, semantic z-index layers, and inverted text colors properly."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Toast, ToastVisibility } from \"@/components/ui/toast\";",
    "exampleCode": "import { ToastVisibility } from \"@/components/ui/toast\";\n\nexport default function ToastDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <ToastVisibility position=\"bottom-right\" duration={4000} />\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "select",
        "name": "position",
        "label": "Position",
        "defaultValue": "bottom-right",
        "options": [
          ["top-left", "Top Left"],
          ["top-center", "Top Center"],
          ["top-right", "Top Right"],
          ["bottom-left", "Bottom Left"],
          ["bottom-center", "Bottom Center"],
          ["bottom-right", "Bottom Right"]
        ]
      },
      {
        "type": "range",
        "name": "duration",
        "label": "Timer (ms, 0=off)",
        "defaultValue": 4000,
        "min": 0,
        "max": 8000,
        "step": 1000
      },
      {
        "type": "boolean",
        "name": "dismissible",
        "label": "Close Button",
        "defaultValue": true
      },
      {
        "type": "boolean",
        "name": "showProgress",
        "label": "Progress Bar",
        "defaultValue": true
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.position && values.position !== "bottom-right"
          ? `position="${values.position}"`
          : "",
        values.duration && values.duration !== "4000"
          ? `duration={${values.duration === "0" ? "null" : values.duration}}`
          : "",
        values.dismissible === "false" ? "dismissible={false}" : "",
        values.showProgress === "false" ? "showProgress={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<ToastVisibility${props ? ` ${props}` : ""} />`;
    }
  },
  "examples": [
    {
      "id": "toast-uncontrolled",
      "title": "Self-Contained Uncontrolled Trigger",
      "description": "A plug-and-play notification setup containing its own internal queue, auto-dismiss timers, and stacked overlay presentation.",
      "demo": "ToastUncontrolledPreview",
      "code": "import { ToastVisibility } from \"@/components/ui/toast\";\n\nexport default function ToastUncontrolledDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <ToastVisibility />\n    </div>\n  );\n}"
    },
    {
      "id": "toast-controlled",
      "title": "Programmatic Controlled Framework",
      "description": "Demonstrates how to manually track visibility timers and dispatch messages programmatically from state variables.",
      "demo": "ToastControlledPreview",
      "code": "import * as React from \"react\";\nimport { Toast } from \"@/components/ui/toast\";\n\nexport default function ToastControlledDemo() {\n  const [showToast, setShowToast] = React.useState(false);\n\n  React.useEffect(() => {\n    if (!showToast) return;\n\n    const timeout = setTimeout(() => {\n      setShowToast(false);\n    }, 3000);\n\n    return () => clearTimeout(timeout);\n  }, [showToast]);\n\n  return (\n    <div className=\"flex max-w-sm flex-col items-center gap-4 rounded-xl border border-border bg-surface p-6 shadow-sm mx-auto\">\n      <p className=\"text-center text-xs text-fg-muted\">\n        Trigger a toast programmatically.\n      </p>\n\n      <button\n        type=\"button\"\n        onClick={() => setShowToast(true)}\n        className=\"rounded-md bg-primary px-4 py-2 text-sm font-medium text-fg-inverse transition-colors hover:bg-primary-hover\"\n      >\n        Trigger Toast\n      </button>\n\n      {showToast && (\n        <Toast\n          toastMessage=\"Event has been created\"\n          toastDescription=\"Sunday, December 03, 2023 at 9:00 AM\"\n          actionLabel=\"Undo\"\n          onDismiss={() => setShowToast(false)}\n          onAction={() => setShowToast(false)}\n        />\n      )}\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "position",
      "type": "\"top-left\" | \"top-center\" | \"top-right\" | \"bottom-left\" | \"bottom-center\" | \"bottom-right\"",
      "defaultValue": "\"bottom-right\"",
      "description": "Screen corner or center edge where the toast stack appears."
    },
    {
      "name": "duration",
      "type": "number | null",
      "defaultValue": "4000",
      "description": "Auto-dismiss timer in milliseconds. Set to null or 0 to disable auto-dismiss."
    },
    {
      "name": "dismissible",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Renders an optional close button on the toast."
    },
    {
      "name": "showProgress",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Shows an animated timer progress bar along the bottom edge of the toast."
    },
    {
      "name": "swipeToDismiss",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Allows the leading toast to dismiss with a sideways or upward swipe, or Escape."
    },
    {
      "name": "onDismiss",
      "type": "() => void",
      "description": "Runs after the swipe exit. Remove that toast from your queue here."
    },
    {
      "name": "Toast.toastMessage",
      "type": "string",
      "description": "The primary feedback text string displayed clearly inside the floating notification surface."
    },
    {
      "name": "Toast.toastDescription",
      "type": "string",
      "description": "Optional secondary line shown below the primary feedback message."
    },
    {
      "name": "Toast.actionLabel",
      "type": "string",
      "description": "Optional label for the action button rendered on the right side of the toast."
    },
    {
      "name": "Toast.stackIndex",
      "type": "number",
      "description": "Controls the visual offset and layering when multiple toasts are rendered as an overlay stack."
    }
  ]
};
