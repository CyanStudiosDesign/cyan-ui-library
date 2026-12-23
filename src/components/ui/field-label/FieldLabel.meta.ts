import type { ComponentMeta } from "@/registry/types";

export const fieldLabelMeta: ComponentMeta = {
  "slug": "field-label",
  "title": "Field Label",
  "category": "inputs",
  "description": "A simple text label for form inputs. It connects directly with inputs using native HTML attributes to help screen readers and ensure proper spacing across all your forms.",
  "installation": {
    "command": "cyan add field-label",
    "manual": [
      "Copy the field-label component file directly into your local components/ui directory.",
      "Ensure your global theme definitions include the core text-fg system color variable mapping."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { FieldLabel } from \"@/components/ui/field-label\";",
    "exampleCode": "export default function FieldLabelDemo() {\n  return (\n    <div className=\"w-full max-w-sm space-y-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      <FieldLabel htmlFor=\"user-email\">Email Address</FieldLabel>\n      <input \n        id=\"user-email\" \n        type=\"email\" \n        placeholder=\"name@example.com\"\n        className=\"w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors\"\n      />\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "input-pairings",
      "title": "Form Field Pairings",
      "description": "Bundled layouts showing standard text input fields alongside custom utility styling variants.",
      "demo": "FieldLabelPairingsPreview",
      "code": "import { FieldLabel } from \"@/components/ui/field-label\";\n\nexport default function FieldLabelPairingsGroup() {\n  return (\n    <div className=\"flex flex-col gap-6 w-full max-w-sm\">\n      {/* Category 1: Standard Text Field Pairing */}\n      <div className=\"flex flex-col\">\n        <FieldLabel htmlFor=\"user-name\">Full Name</FieldLabel>\n        <input \n          id=\"user-name\" \n          type=\"text\" \n          placeholder=\"John Doe\"\n          className=\"w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors\"\n        />\n      </div>\n\n      {/* Category 2: Styled Variant Overriding Default Colors */}\n      <div className=\"flex flex-col\">\n        <FieldLabel htmlFor=\"user-token\" className=\"text-primary font-bold\">\n          Security Access Token\n        </FieldLabel>\n        <input \n          id=\"user-token\" \n          type=\"password\" \n          placeholder=\"••••••••\"\n          className=\"w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors\"\n        />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "htmlFor",
      "type": "string",
      "description": "The unique ID of the input field this label belongs to. Clicking the text will automatically place focus onto that linked element."
    },
    {
      "name": "children",
      "type": "React.ReactNode",
      "description": "The string text, description, or indicator symbols to display inside the label boundary."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style rules appended to the element wrapper layer using the standard cn() template utility."
    }
  ]
};
