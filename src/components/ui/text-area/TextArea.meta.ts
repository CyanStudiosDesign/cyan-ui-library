import type { ComponentMeta } from "@/registry/types";

export const textAreaMeta: ComponentMeta = {
  "slug": "text-area",
  "title": "Text Area",
  "category": "inputs",
  "description": "A multiline text input component that automatically expands its height to fit the text typed inside it, capped at a maximum layout threshold limit.",
  "installation": {
    "command": "cyan ui text-area",
    "manual": [
      "Copy the textarea component file directly into your local components/ui directory.",
      "Verify that your local theme definitions include the core border, bg-canvas, and text-fg-muted design token variables."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { TextArea } from \"@/components/ui/text-area\";",
    "exampleCode": "export default function TextareaDemo() {\n  return (\n    <div className=\"w-full max-w-xl rounded-xl border border-border bg-surface p-6 mx-auto\">\n      <TextArea />\n    </div>\n  );\n}"
  },
  "playground": {
    "controls": [
      {
        "type": "text",
        "name": "placeholder",
        "label": "Placeholder",
        "defaultValue": "Share how this component feels..."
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
        values.placeholder ? `placeholder="${values.placeholder}"` : "",
        values.disabled === "true" ? "disabled" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<TextArea${props ? ` ${props}` : ""} />`;
    }
  },
  "examples": [
    {
      "id": "textarea-default",
      "title": "Default Text Area Box",
      "description": "Standard multiline auto-expanding field framework embedded inside an enclosed surface panel canvas.",
      "demo": "TextareaVariantsPreview",
      "code": "import { TextArea } from \"@/components/ui/text-area\";\n\nexport default function TextareaDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-xl rounded-xl border border-border bg-surface p-6 mx-auto\">\n      <TextArea />\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "placeholder",
      "type": "string",
      "defaultValue": "\"Type your message here...\"",
      "description": "The ghost background description copy visible in the text block before the user types a value."
    },
    {
      "name": "className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Custom style override strings passed directly onto the underlying HTML textarea element via the standard cn() merge tool."
    }
  ]
};
