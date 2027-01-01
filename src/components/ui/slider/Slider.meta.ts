import type { ComponentMeta } from "@/registry/types";

export const sliderMeta: ComponentMeta = {
  "slug": "slider",
  "title": "Slider",
  "category": "inputs",
  "description": "Drag across a track of bars. Faster movement lifts a taller wake, which settles as you slow down.",
  "installation": {
    "manual": [
      "Copy src/components/ui/slider into your project.",
      "Use the Cyan theme tokens from src/app/globals.css."
    ]
  },
  "dependencies": {
    "peerDependencies": [
      "react"
    ]
  },
  "usage": {
    "importCode": "import { Slider } from \"@/components/ui/slider\";",
    "exampleCode": "<Slider ariaLabel=\"Volume\" defaultValue={54} showValue />"
  },
  "playground": {
    "controls": [
      {
        "type": "range",
        "name": "gap",
        "label": "Gap (px)",
        "defaultValue": 4,
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "type": "range",
        "name": "height",
        "label": "Height (px)",
        "defaultValue": 56,
        "min": 28,
        "max": 96,
        "step": 2
      },
      {
        "type": "range",
        "name": "bars",
        "label": "Bars",
        "defaultValue": 32,
        "min": 12,
        "max": 48,
        "step": 2
      },
      {
        "type": "boolean",
        "name": "showValue",
        "label": "Show Number",
        "defaultValue": true
      },
      {
        "type": "select",
        "name": "sound",
        "label": "Sound",
        "defaultValue": "hush",
        "options": [
          ["hush", "Hush"],
          ["wave", "Wave"],
          ["flux", "Flux"],
          ["none", "None"]
        ]
      },
      {
        "type": "boolean",
        "name": "disabled",
        "label": "Disabled",
        "defaultValue": false
      }
    ],
    "code": (values, importCode) => {
      const props = [
        `ariaLabel="Volume"`,
        `defaultValue={54}`,
        values.gap !== "4" ? `gap={${values.gap}}` : "",
        values.height !== "56" ? `height={${values.height}}` : "",
        values.bars !== "32" ? `bars={${values.bars}}` : "",
        values.showValue !== "false" ? "showValue" : "",
        values.sound && values.sound !== "hush" ? `sound="${values.sound}"` : "",
        values.disabled === "true" ? "disabled" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Slider ${props} />`;
    }
  },
  "examples": [
    {
      "id": "volume",
      "title": "Volume",
      "description": "Try dragging slowly, then flicking across the track. The slider also responds to the arrow keys.",
      "demo": "SliderPreview",
      "code": "<Slider ariaLabel=\"Volume\" defaultValue={54} showValue />"
    }
  ],
  "props": [
    {
      "name": "value",
      "type": "number",
      "defaultValue": "—",
      "description": "Controlled value."
    },
    {
      "name": "defaultValue",
      "type": "number",
      "defaultValue": "50",
      "description": "Initial uncontrolled value."
    },
    {
      "name": "onChange",
      "type": "(value: number) => void",
      "defaultValue": "—",
      "description": "Called on each new snapped value from pointer or keyboard input."
    },
    {
      "name": "min",
      "type": "number",
      "defaultValue": "0",
      "description": "Lowest value."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "100",
      "description": "Upper limit for the snapping grid."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "Snapping increment. Larger steps pulse the wake at each notch."
    },
    {
      "name": "bars",
      "type": "number",
      "defaultValue": "32",
      "description": "Number of bars in the track."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "56",
      "description": "Maximum bar height in pixels."
    },
    {
      "name": "restHeight",
      "type": "number",
      "defaultValue": "12",
      "description": "Resting bar height in pixels."
    },
    {
      "name": "gap",
      "type": "number",
      "defaultValue": "4",
      "description": "Gap between bars in pixels, reduced when space is tight."
    },
    {
      "name": "fillColor",
      "type": "string",
      "defaultValue": "var(--color-fg)",
      "description": "Color of lit bars."
    },
    {
      "name": "trackColor",
      "type": "string",
      "defaultValue": "var(--color-border)",
      "description": "Color of unlit bars."
    },
    {
      "name": "crestColor",
      "type": "string",
      "defaultValue": "\"\"",
      "description": "Optional tint that blends into the raised bars as they lift."
    },
    {
      "name": "sensitivity",
      "type": "number",
      "defaultValue": "1",
      "description": "How strongly drag speed raises the wake."
    },
    {
      "name": "reach",
      "type": "number",
      "defaultValue": "6",
      "description": "Half-width of the wake at full speed, in bars."
    },
    {
      "name": "skew",
      "type": "number",
      "defaultValue": "0.6",
      "description": "Makes the wake wider behind the drag. Zero is symmetric."
    },
    {
      "name": "glide",
      "type": "number",
      "defaultValue": "0.3",
      "description": "How long the fill takes to settle, in seconds."
    },
    {
      "name": "smoothing",
      "type": "number",
      "defaultValue": "100",
      "description": "Velocity smoothing in milliseconds."
    },
    {
      "name": "showValue",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Shows a fixed-width readout beside the track."
    },
    {
      "name": "formatValue",
      "type": "(value: number) => string",
      "defaultValue": "—",
      "description": "Formats the readout and the value announced to assistive technology."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Dims the slider and disables interaction."
    },
    {
      "name": "ariaLabel",
      "type": "string",
      "defaultValue": "\"Value\"",
      "description": "Accessible name for the slider."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "\"\"",
      "description": "Classes applied to the slider root."
    },
    {
      "name": "id",
      "type": "string",
      "defaultValue": "—",
      "description": "ID of the range input, for associating an external label."
    }
  ]
};
