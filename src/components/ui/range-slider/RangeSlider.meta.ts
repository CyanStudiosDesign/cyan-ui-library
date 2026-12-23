import type { ComponentMeta } from "@/registry/types";

export const rangeSliderMeta: ComponentMeta = {
  "slug": "range-slider",
  "title": "Range Slider",
  "category": "inputs",
  "description": "An interactive track slider supporting single values or double-ended range boundaries. It features automated step snapping, mobile touch swipe support, and built-in handle overlap collision tracking.",
  "installation": {
    "command": "cyan add range-slider",
    "manual": [
      "Copy the range-slider component file directly into your local components/ui directory.",
      "Verify that your global CSS setup exposes your core color variables (such as var(--color-primary)) correctly."
    ]
  },
  "usage": {
    "importCode": "import { RangeSlider, RangeSliderContent, RangeSliderThumb } from \"@/components/ui/range-slider\";",
    "exampleCode": "import { RangeSlider, RangeSliderContent, RangeSliderThumb } from \"@/components/ui/range-slider\";\n\nexport default function SliderDemo() {\n  return (\n    <RangeSlider min={0} max={100} defaultValue={[40]}>\n      <RangeSliderContent />\n      <RangeSliderThumb index={0} />\n    </RangeSlider>\n  );\n}"
  },
  "composition": {
    "name": "RangeSlider",
    "children": [
      {
        "name": "RangeSliderContent"
      },
      {
        "name": "RangeSliderThumb"
      },
      {
        "name": "RangeSliderThumb"
      }
    ]
  },
  "examples": [
    {
      "id": "single-thumb",
      "title": "Single Handle Control",
      "description": "The classic horizontal track containing a single adjustment knob, ideal for general metrics like audio volume levels or lighting adjustments.",
      "demo": "RangeSliderSinglePreview",
      "code": "import { RangeSlider, RangeSliderContent, RangeSliderThumb } from \"@/components/ui/range-slider\";\n\nexport default function SliderDemo() {\n  return (\n    <RangeSlider min={0} max={100} defaultValue={[40]}>\n      <RangeSliderContent />\n      <RangeSliderThumb index={0} />\n    </RangeSlider>\n  );\n}"
    },
    {
      "id": "range-arrangements",
      "title": "Interval Bounds & Sliders",
      "description": "Bundled layouts displaying standard linear single-knob pickers alongside a double-ended price bracket selector configuration.",
      "demo": "RangeSliderVariantsPreview",
      "code": "import * as React from \"react\";\nimport { RangeSlider, RangeSliderContent, RangeSliderThumb } from \"@/components/ui/range-slider\";\n\nexport default function SliderVariantsGroup() {\n  const [range, setRange] = React.useState([250, 750]);\n\n  return (\n    <div className=\"flex flex-col gap-8 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      {/* Category 1: Single Value Control Selector */}\n      <div className=\"space-y-1.5\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider\">Volume Level (Single Thumb)</span>\n        <RangeSlider min={0} max={100} defaultValue={[40]}>\n          <RangeSliderContent />\n          <RangeSliderThumb index={0} />\n        </RangeSlider>\n      </div>\n\n      {/* Category 2: Dual Bound Interval Protection Filter */}\n      <div className=\"space-y-1.5\">\n        <div className=\"flex justify-between items-center\">\n          <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider\">Price Bounds (Dual Thumb)</span>\n          <span className=\"text-xs font-mono font-bold text-primary\">${range[0]} - ${range[1]}</span>\n        </div>\n        <RangeSlider min={0} max={1000} step={50} defaultValue={range} onChange={setRange}>\n          <RangeSliderContent />\n          <RangeSliderThumb index={0} />\n          <RangeSliderThumb index={1} />\n        </RangeSlider>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "min",
      "type": "number",
      "defaultValue": "0",
      "description": "The absolute lowest value possible, matching the far left edge boundary of the slider track."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "100",
      "description": "The highest possible threshold value, locking coordinates to the maximum rightmost point."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "The incremental numerical bracket snap constraint used to round cursor dragging coordinates to clean values."
    },
    {
      "name": "defaultValue",
      "type": "number[]",
      "defaultValue": "[20, 80]",
      "description": "An array tracking starting points. Passing one index renders a single thumb slider, while a two-item array instantiates a range slider."
    },
    {
      "name": "colorScheme",
      "type": "string",
      "defaultValue": "\"var(--color-primary)\"",
      "description": "The color rule applied across the active filled track area and the circular outline rings of the thumbs."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Locks down adjustments, ignores clicks, turns off hover feedback transitions, and dims the entire component with an opacity overlay mask."
    },
    {
      "name": "onChange",
      "type": "(values: number[]) => void",
      "description": "A callback function triggered immediately upon dragging or tracking adjustments, returning an updated array containing the fresh number parameters."
    }
  ]
};
