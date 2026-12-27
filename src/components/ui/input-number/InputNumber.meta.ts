import type { ComponentMeta } from "@/registry/types";

export const inputNumberMeta: ComponentMeta = {
  "slug": "input-number",
  "title": "Input Number",
  "category": "inputs",
  "description": "A number field component equipped with convenient plus and minus buttons. It helps users change quantities or values safely by enforcing minimum and maximum limits.",
  "installation": {
    "command": "cyan ui input-number",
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
      "title": "Interactive Number Counter",
      "description": "Animated counter with fluid + / - controls and click-to-edit manual numeric input.",
      "demo": "InputNumberHorizontalPreview",
      "code": "import * as React from \"react\";\nimport { InputNumber } from \"@/components/ui/input-number\";\n\nexport default function InputNumberDemo() {\n  const [value, setValue] = React.useState(12);\n  return <InputNumber value={value} onChange={setValue} negative />;\n}"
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
      "name": "negative",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Allows negative values when decrementing or typing manually."
    },
    {
      "name": "min",
      "type": "number",
      "defaultValue": "-10000",
      "description": "The lowest allowed value. Reaching this number automatically disables the minus button and clamps manual input."
    },
    {
      "name": "max",
      "type": "number",
      "defaultValue": "10000",
      "description": "The absolute highest allowed value. Reaching this number automatically disables the plus button."
    },
    {
      "name": "step",
      "type": "number",
      "defaultValue": "1",
      "description": "The mathematical interval amount added or subtracted from your value every time a button is clicked."
    }
  ]
};
