import type { ComponentMeta } from "@/registry/types";

export const keyRevealMeta: ComponentMeta = {
  "slug": "key-reveal",
  "title": "Key Reveal",
  "category": "display",
  "isNew": true,
  "gridSpan": "1x2",
  "description": "Reveal or copy a masked value. Only the hidden characters animate, and each character keeps its place.",
  "installation": {
    "manual": [
      "Copy src/components/ui/key-reveal, src/components/ui/tooltip, and src/components/text/split-text into the same locations in your project.",
      "Copy src/motion and src/lib/cn.ts, and use Cyan’s globals.css theme tokens. The @/ alias should resolve to src/. Tooltip uses the existing clsx and tailwind-merge dependencies."
    ]
  },
  "dependencies": {
    "peerDependencies": [
      "react"
    ]
  },
  "usage": {
    "importCode": "import { KeyReveal } from \"@/components/ui/key-reveal\";",
    "exampleCode": "<KeyReveal value=\"rb_demo_9Vx2Lm74\" label=\"Demo API key\" />"
  },
  "examples": [
    {
      "id": "toggle",
      "title": "Click to reveal",
      "demo": "KeyRevealTogglePreview",
      "code": "<KeyReveal value=\"rb_demo_9Vx2Lm74\" label=\"Demo API key\" />"
    }
  ],
  "props": [
    {
      "name": "value",
      "type": "string",
      "defaultValue": "\"rb_demo_9Vx2Lm74\"",
      "description": "Text to mask and copy. Only pass values the viewer may access. An empty string disables both actions."
    },
    {
      "name": "label",
      "type": "string",
      "defaultValue": "\"API key\"",
      "description": "Accessible name for the field and its actions."
    },
    {
      "name": "reveal",
      "type": "\"toggle\" | \"hold\"",
      "defaultValue": "\"toggle\"",
      "description": "Reveal on activation or only while pressed. Escape, tab hiding, or window blur masks either mode."
    },
    {
      "name": "visibleStart",
      "type": "number",
      "defaultValue": "3",
      "description": "Characters left visible at the start. At least one character always stays masked."
    },
    {
      "name": "visibleEnd",
      "type": "number",
      "defaultValue": "4",
      "description": "Characters left visible at the end after allocating the start."
    },
    {
      "name": "width",
      "type": "number | string",
      "defaultValue": "\"22rem\"",
      "description": "Field width in pixels or CSS units, capped by the available space."
    },
    {
      "name": "radius",
      "type": "number | string",
      "defaultValue": "var(--radius)",
      "description": "Corner radius in pixels, CSS units, or a theme token."
    },
    {
      "name": "copyable",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Show the copy button. It copies the full value even while masked."
    },
    {
      "name": "showIcon",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Show the decorative key icon."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Keep the value masked and disable both buttons."
    },
    {
      "name": "hideAfter",
      "type": "number",
      "defaultValue": "5000",
      "description": "Maximum time revealed, in milliseconds, in either mode. Use 0 to turn off the timer."
    },
    {
      "name": "onCopy",
      "type": "() => void",
      "description": "Runs after the browser confirms the copy."
    },
    {
      "name": "onCopyError",
      "type": "(error: unknown) => void",
      "description": "Runs when clipboard access is unavailable or the write is rejected."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Classes passed to the root element."
    }
  ]
};
