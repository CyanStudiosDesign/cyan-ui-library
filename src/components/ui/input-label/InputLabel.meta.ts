import type { ComponentMeta } from "@/registry/types";

export const inputLabelMeta: ComponentMeta = {
  "slug": "input-label",
  "title": "Input Label",
  "category": "inputs",
  "description": "Outlined text field whose label rests inside like a placeholder, then floats onto the top border when the field is focused or filled.",
  "installation": {
    "manual": [
      "Copy src/components/ui/input-label into the same location in your project.",
      "Copy src/lib/cn.ts, and use Cyan’s globals.css theme tokens. The @/ alias should resolve to src/. The component uses the existing clsx and tailwind-merge dependencies through cn."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { InputLabel } from \"@/components/ui/input-label\";",
    "exampleCode": "<InputLabel label=\"Email\" type=\"email\" autoComplete=\"email\" />"
  },
  "examples": [
    {
      "id": "default",
      "title": "Floating label",
      "demo": "InputLabelPreview",
      "code": "<InputLabel label=\"Email\" type=\"email\" autoComplete=\"email\" />"
    }
  ],
  "props": [
    {
      "name": "label",
      "type": "ReactNode",
      "description": "Required. The label, and the field’s accessible name. It rests inside the field, then floats onto the top border."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\"",
      "defaultValue": "\"md\"",
      "description": "Height of the field: 40, 48 or 56 px."
    },
    {
      "name": "invalid",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Danger border and label. Sets aria-invalid on the input."
    },
    {
      "name": "alwaysFloat",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Keeps the label on the border when the field is empty and unfocused. Use it for date, time and file inputs."
    },
    {
      "name": "placeholder",
      "type": "string",
      "description": "Shown only once the label has floated out of its way."
    },
    {
      "name": "id",
      "type": "string",
      "defaultValue": "useId()",
      "description": "Id linking the label to the input."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Classes passed to the wrapper element. Set --input-label-bg here when the field sits on a surface other than the page background."
    },
    {
      "name": "inputClassName",
      "type": "string",
      "description": "Classes passed to the input element."
    },
    {
      "name": "…rest",
      "type": "InputHTMLAttributes<HTMLInputElement>",
      "description": "Passed to the input: value, onChange, type, disabled, autoComplete and the rest. The ref is forwarded to the input."
    }
  ]
};
