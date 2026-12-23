import type { ComponentMeta } from "@/registry/types";

export const inputNumberMeta: ComponentMeta = {
  "slug": "input-number",
  "title": "Input Number",
  "category": "inputs",
  "description": "A number field component equipped with convenient plus and minus buttons. It helps users change quantities or values safely by enforcing minimum and maximum limits.",
  "installation": {
    "command": "cyan add input-number",
    "manual": [
      "Copy the input-number core, variants, and control sub-files directly into your local components/ui directory.",
      "Verify that focus-ring-visible is configured within your global utility rules for semantic keyboard accessibility."
    ]
  },
  "usage": {
    "importCode": "import { InputNumber } from \"@/components/ui/input-number\";",
    "exampleCode": "import * as React from \"react\";\nimport { InputNumber } from \"@/components/ui/input-number\";\n\nexport default function InputNumberHorizontalDemo() {\n  const [value, setValue] = React.useState(1);\n  return <InputNumber value={value} onChange={setValue} type=\"horizontal\" />;\n}"
  },
  "examples": [
    {
      "id": "horizontal-default",
      "title": "Horizontal Layout",
      "description": "The default row alignment placing symmetrical decrement and increment buttons directly on either side of the center text field.",
      "demo": "InputNumberHorizontalPreview",
      "code": "import * as React from \"react\";\nimport { InputNumber } from \"@/components/ui/input-number\";\n\nexport default function InputNumberHorizontalDemo() {\n  const [value, setValue] = React.useState(1);\n  return <InputNumber value={value} onChange={setValue} type=\"horizontal\" />;\n}"
    },
    {
      "id": "layout-variants",
      "title": "Display Layout Shapes",
      "description": "Bundled layouts displaying space-saving stacked blocks, scaled-down compact elements, and pre-labeled headers.",
      "demo": "InputNumberVariantsPreview",
      "code": "import * as React from \"react\";\nimport { InputNumber } from \"@/components/ui/input-number\";\n\nexport default function InputNumberVariantsGroup() {\n  const [val1, setVal1] = React.useState(10);\n  const [val2, setVal2] = React.useState(5);\n  const [val3, setVal3] = React.useState(1);\n\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n          <div className=\"w-full max-w-xs flex flex-col items-center justify-center gap-6 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n            {/* Vertical Stack Variant */}\n            <div className=\"w-full flex flex-col items-center space-y-1.5\">\n              <span className=\"text-xs text-center font-semibold text-fg-muted uppercase tracking-wider block w-full\">\n                Vertical Controls\n              </span>\n              <InputNumber value={val1} onChange={setVal1} type=\"vertical\" />\n            </div>\n    \n            {/* Compact Table-Row Variant */}\n            <div className=\"w-full flex flex-col items-center space-y-1.5\">\n              <span className=\"text-xs text-center font-semibold text-fg-muted uppercase tracking-wider block w-full\">\n                Compact Layout\n              </span>\n              <InputNumber value={val2} onChange={setVal2} type=\"compact\" min={1} max={10} />\n            </div>\n          </div>\n        </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "value",
      "type": "number",
      "description": "The current controlled number value managed by your parent component state hook."
    },
    {
      "name": "onChange",
      "type": "(value: number) => void",
      "description": "A callback function triggered when the value updates, passing down the freshly adjusted and bounded number."
    },
    {
      "name": "type",
      "type": "\"horizontal\" | \"vertical\" | \"compact\" | \"labeled\"",
      "defaultValue": "\"horizontal\"",
      "description": "Switches the overall design look to arrange buttons in rows, column stacks, small dense rows, or labeled text cards."
    },
    {
      "name": "min",
      "type": "number",
      "defaultValue": "0",
      "description": "The lowest allowed value. Reaching this number automatically freezes the minus button and blocks lower inputs."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "10000",
      "description": "The absolute highest allowed value. Reaching this number automatically locks down the plus button."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "The mathematical interval amount added or subtracted from your value every time a button is clicked."
    }
  ]
};
