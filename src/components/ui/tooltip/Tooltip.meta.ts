import type { ComponentMeta } from "@/registry/types";

export const tooltipMeta: ComponentMeta = {
  "slug": "tooltip",
  "title": "Tooltip",
  "category": "feedback",
  "description": "A small context information bubble that floats into view when a user hovers over an element, providing a helpful description or shortcut tip.",
  "installation": {
    "command": "cyan ui tooltip",
    "manual": [
      "Copy the tooltip component file directly into your local components/ui directory.",
      "Verify that your global CSS configurations declare target z-indices for popover layers seamlessly."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Tooltip } from \"@/components/ui/tooltip\";",
    "exampleCode": "import * as React from \"react\";\nimport { Tooltip } from \"@/components/ui/tooltip\";\n\nexport default function TooltipDemo() {\n  return (\n    <div className=\"flex justify-center p-12 bg-surface border border-border rounded-xl shadow-sm w-full max-w-sm mx-auto\">\n      <Tooltip tooltipText=\"Add to workspace library\" position=\"top\" duration={200}>\n        <button className=\"px-4 py-2 bg-primary text-fg-inverse rounded-md text-sm font-medium shadow-sm hover:opacity-90 transition-opacity\">\n          Hover Over Me\n        </button>\n      </Tooltip>\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "text",
        "name": "tooltipText",
        "label": "Text",
        "defaultValue": "Add to workspace library"
      },
      {
        "type": "select",
        "name": "position",
        "label": "Position",
        "defaultValue": "top",
        "options": [
          ["top", "Top"],
          ["bottom", "Bottom"],
          ["left", "Left"],
          ["right", "Right"]
        ]
      },
      {
        "type": "select",
        "name": "duration",
        "label": "Duration (ms)",
        "defaultValue": "200",
        "options": [
          ["75", "75ms"],
          ["150", "150ms"],
          ["200", "200ms"],
          ["300", "300ms"],
          ["500", "500ms"]
        ]
      }
    ],
    "code": (values, importCode) => {
      const props = [
        `tooltipText="${values.tooltipText || "Add to workspace library"}"`,
        values.position && values.position !== "top" ? `position="${values.position}"` : "",
        values.duration && values.duration !== "200" ? `duration={${values.duration}}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Tooltip ${props}>\n  <button>Hover Over Me</button>\n</Tooltip>`;
    }
  },
  "examples": [
    {
      "id": "tooltip-arrangements",
      "title": "Placement Direction Layouts",
      "description": "Bundled layouts displaying tooltips anchored above, below, or to the sides of active button triggers.",
      "demo": "TooltipVariantsPreview",
      "code": "import { Tooltip } from \"@/components/ui/tooltip\";\nimport { Heart, Share } from \"lucide-react\";\n\nexport default function TooltipVariantsGroup() {\n  return (\n    <div className=\"flex items-center gap-4 p-4 bg-surface border border-border rounded-xl shadow-sm w-fit mx-auto\">\n      {/* Category 1: Tooltip Popover Oriented Above */}\n      <Tooltip tooltipText=\"Bookmark Item\" position=\"top\">\n        <button className=\"p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors\">\n          <Heart className=\"w-4 h-4\" />\n        </button>\n      </Tooltip>\n\n      {/* Category 2: Tooltip Popover Oriented Below */}\n      <Tooltip tooltipText=\"Share Resource\" position=\"bottom\">\n        <button className=\"p-2 border border-border bg-canvas rounded-md text-fg hover:bg-subtle transition-colors\">\n          <Share className=\"w-4 h-4\" />\n        </button>\n      </Tooltip>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "tooltipText",
      "type": "string",
      "description": "The description text message or short tip displayed inside the floating info bubble."
    },
    {
      "name": "position",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "defaultValue": "\"top\"",
      "description": "Controls which cardinal side of the trigger element the popup bubble emerges from."
    },
    {
      "name": "duration",
      "type": "75 | 100 | 150 | 200 | 300 | 500",
      "defaultValue": "200",
      "description": "The fade transition animation timing framework (measured in milliseconds) applied when toggling visibility."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style classes appended directly onto the popover bubble container layer via your cn() merge utility tool."
    }
  ]
};
