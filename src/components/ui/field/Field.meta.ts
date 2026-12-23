import type { ComponentMeta } from "@/registry/types";

export const fieldMeta: ComponentMeta = {
  "slug": "field",
  "title": "Field",
  "category": "inputs",
  "description": "A composable form field system that provides consistent structure for labels, descriptions, content regions and validation messages while maintaining accessibility relationships.",
  "installation": {
    "command": "cyan add field",
    "manual": [
      "Copy the Field component files into your components/field directory.",
      "Import the Field primitives from the package index file.",
      "Wrap related form elements within a Field component to automatically share context and accessibility identifiers."
    ]
  },
  "usage": {
    "importCode": "import {\n  Field,\n  FieldTitle,\n  FieldContent,\n  FieldDescription,\n  FieldError,\n} from \"@/components/ui/field\";",
    "exampleCode": "<Field id=\"email\">\n  <FieldTitle>Email Address</FieldTitle>\n\n  <FieldContent>\n    <input\n      id=\"email\"\n      type=\"email\"\n      placeholder=\"john@example.com\"\n      className=\"w-full rounded-md border border-border px-3 py-2\"\n    />\n  </FieldContent>\n\n  <FieldDescription>\n    We'll use this email to contact you.\n  </FieldDescription>\n</Field>"
  },
  "examples": [
    {
      "id": "basic-field",
      "title": "Basic Field",
      "description": "Displays a label, content region and helper description using the shared Field context.",
      "demo": "Default",
      "code": "<Field id=\"email\">\n  <FieldTitle>Email Address</FieldTitle>\n\n  <FieldContent>\n    <input\n      id=\"email\"\n      type=\"email\"\n      placeholder=\"john@example.com\"\n      className=\"w-full rounded-md border border-border px-3 py-2\"\n    />\n  </FieldContent>\n\n  <FieldDescription>\n    We'll use this email to contact you.\n  </FieldDescription>\n</Field>"
    },
    {
      "id": "field-with-error",
      "title": "Field Validation",
      "description": "Shows validation feedback using FieldError while maintaining consistent field structure.",
      "demo": "Default",
      "code": "<Field id=\"password\" error=\"Password must contain at least 8 characters\">\n  <FieldTitle>Password</FieldTitle>\n\n  <FieldContent>\n    <input\n      id=\"password\"\n      type=\"password\"\n      className=\"w-full rounded-md border border-border px-3 py-2\"\n    />\n  </FieldContent>\n\n  <FieldError />\n</Field>"
    }
  ],
  "props": [
    {
      "name": "Field.id",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Unique identifier used to associate labels, descriptions and error messages with field content."
    },
    {
      "name": "Field.error",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Validation message displayed through FieldError when present."
    },
    {
      "name": "Field.className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Additional utility classes applied to the root Field container."
    },
    {
      "name": "FieldTitle.className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Additional classes applied to the label element."
    },
    {
      "name": "FieldContent.className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Additional classes applied to the content wrapper element."
    },
    {
      "name": "FieldDescription.className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Additional classes applied to the helper text element."
    },
    {
      "name": "FieldError.className",
      "type": "string",
      "defaultValue": "undefined",
      "description": "Additional classes applied to the error message element."
    }
  ]
};
