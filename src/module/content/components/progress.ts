import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function ProgressDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Progress value={50} />
    </div>
  );
}`;

export const progressDoc: ComponentDoc = {
  slug: "progress",
  title: "Progress Bar",
  description:
    "A clean horizontal loading bar used to show completion status, loading states, or file upload percentages visually.",

  installation: {
    command: "cyan add progress",
    manual: [
      "Copy the progress component files directly into your local components/ui directory.",
      "Verify your canvas background and theme token mappings match your root stylesheet config setup.",
    ],
  },

  usage: {
    importCode: `import { Progress } from "@/components/ui/progress/Progress";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "progress-default",
      title: "Default Static Baseline",
      description: "A standard base configuration showing a fixed, non-animated metric snapshot.",
      previewKey: "progress-default",
      code: `import { Progress } from "@/components/ui/progress/Progress";

export default function ProgressDefaultDemo() {
  return (
    <div className="max-w-sm mx-auto">
      <Progress value={50} />
    </div>
  );
}`,
    },
    {
      id: "progress-animated",
      title: "Live Synchronization Loop",
      description: "An animated, interval-driven implementation displaying contextual text percentages paired with live loading increments.",
      previewKey: "progress-animated",
      code: `import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress/Progress";

export default function ProgressAnimatedDemo() {
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((previous) => (previous >= 100 ? 15 : previous + 25));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-sm space-y-3 rounded-xl border border-border bg-surface p-5 shadow-sm mx-auto">
      <div className="flex justify-between text-xs text-fg-muted">
        <span>Task Synchronization</span>
        <span className="font-bold text-fg">{progress}%</span>
      </div>

      <Progress value={progress} className="h-2 w-full" />
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "value",
      type: "number",
      description:
        "The completion number value forced within a safe bracket boundary of 0 to 100 (e.g., 0 for empty track, 100 for completed).",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style layout definitions passed directly onto the outer track background rail wrapper via your cn() merge utility tool.",
    },
  ],
};