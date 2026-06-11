import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<ToastVisibility />`;

const controlledExampleCode = `const ControlledToastExample = () => {
  const [showToast, setShowToast] = React.useState(false);

  const handleAction = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm max-w-sm mx-auto">
      <p className="text-xs text-fg-muted text-center">
        Drive floating global feedback banners programmatically from any background process hook layer.
      </p>

      <button
        onClick={handleAction}
        className="px-4 py-2 bg-primary text-fg-inverse rounded-md text-sm font-medium hover:bg-primary-hover transition-colors"
      >
        Trigger Custom Toast Banner
      </button>

      {showToast && (
        <ToastUi toastMessage="Environmental sync completed successfully!" />
      )}
    </div>
  );
};`;

export const toastDoc: ComponentDoc = {
  slug: "toast",
  title: "Toast",
  description:
    "A fleeting pop-up message alert box component designed to float high-priority application cycle feedback messages in a fixed window quadrant before auto-dismissing.",

  installation: {
    command: "cyan add toast",
    manual: [
      "Copy the toast and visibility primitive components into your components/ui/toast directory.",
      "Ensure your design system tokens cover text inversions and high elevation shadows.",
    ],
  },

  usage: {
    importCode: `import ToastUi from "@/components/ui/toast/ToastUi";\nimport ToastVisibility from "@/components/ui/toast/ToastVisibility";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "uncontrolled-toast",
      title: "Self-Contained Trigger State",
      description: "An uncontrolled example tracking its own dispatch state metrics alongside a standardized interaction click button.",
      previewKey: "toast-uncontrolled",
      code: defaultExampleCode,
    },
    {
      id: "controlled-toast",
      title: "Programmatic Visibility Control",
      description: "Isolates the presentational notification tile frame entirely, managing appearance timings and trigger hooks from an external state layer.",
      previewKey: "toast-controlled",
      code: controlledExampleCode,
    },
  ],

  props: [
    {
      name: "ToastUi.toastMessage",
      type: "string",
      description: "The primary informational text message string displayed prominently inside the floating overlay banner canvas.",
    },
  ],
};