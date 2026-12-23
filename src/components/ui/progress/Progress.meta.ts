import type { ComponentMeta } from "@/registry/types";

export const progressMeta: ComponentMeta = {
  "slug": "progress",
  "title": "Progress Bar",
  "category": "feedback",
  "description": "A clean horizontal loading bar used to show completion status, loading states, or file upload percentages visually.",
  "installation": {
    "command": "cyan add progress",
    "manual": [
      "Copy the progress component files directly into your local components/ui directory.",
      "Verify your canvas background and theme token mappings match your root stylesheet config setup."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Progress } from \"@/components/ui/progress\";",
    "exampleCode": "export default function ProgressDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <Progress value={50} />\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "range",
        "name": "value",
        "label": "Progress",
        "defaultValue": 60,
        "min": 0,
        "max": 100,
        "step": 1
      }
    ],
    "code": (values, importCode) =>
      `${importCode}\n\n<Progress value={${values.value ?? "60"}} />`
  },
  "examples": [
    {
      "id": "progress-default",
      "title": "Default Static Baseline",
      "description": "A standard base configuration showing a fixed, non-animated metric snapshot.",
      "demo": "ProgressDefaultPreview",
      "code": "import { Progress } from \"@/components/ui/progress\";\n\nexport default function ProgressDefaultDemo() {\n  return (\n    <div className=\"max-w-sm mx-auto\">\n      <Progress value={50} />\n    </div>\n  );\n}"
    },
    {
      "id": "progress-animated",
      "title": "Live Synchronization Loop",
      "description": "An animated, interval-driven implementation displaying contextual text percentages paired with live loading increments.",
      "demo": "ProgressAnimatedPreview",
      "code": "import { useEffect, useState } from \"react\";\nimport { Progress } from \"@/components/ui/progress\";\n\nexport default function ProgressAnimatedDemo() {\n  const [progress, setProgress] = useState(15);\n\n  useEffect(() => {\n    const interval = setInterval(() => {\n      setProgress((previous) => (previous >= 100 ? 15 : previous + 25));\n    }, 2000);\n\n    return () => clearInterval(interval);\n  }, []);\n\n  return (\n    <div className=\"w-full max-w-sm space-y-3 rounded-xl border border-border bg-surface p-5 shadow-sm mx-auto\">\n      <div className=\"flex justify-between text-xs text-fg-muted\">\n        <span>Task Synchronization</span>\n        <span className=\"font-bold text-fg\">{progress}%</span>\n      </div>\n\n      <Progress value={progress} className=\"h-2 w-full\" />\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "value",
      "type": "number",
      "description": "The completion number value forced within a safe bracket boundary of 0 to 100 (e.g., 0 for empty track, 100 for completed)."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style layout definitions passed directly onto the outer track background rail wrapper via your cn() merge utility tool."
    }
  ]
};
