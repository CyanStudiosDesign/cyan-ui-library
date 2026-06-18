import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Field id="email">
  <FieldTitle>Email Address</FieldTitle>

  <FieldContent>
    <input
      id="email"
      type="email"
      placeholder="john@example.com"
      className="w-full rounded-md border border-border px-3 py-2"
    />
  </FieldContent>

  <FieldDescription>
    We'll use this email to contact you.
  </FieldDescription>
</Field>`;

export const fieldDoc: ComponentDoc = {
  slug: "field",

  title: "Field",

  description:
    "A composable form field system that provides consistent structure for labels, descriptions, content regions and validation messages while maintaining accessibility relationships.",

  installation: {
    command: "cyan add field",

    manual: [
      "Copy the Field component files into your components/field directory.",
      "Import the Field primitives from the package index file.",
      "Wrap related form elements within a Field component to automatically share context and accessibility identifiers.",
    ],
  },

  usage: {
    importCode: `import {
  Field,
  FieldTitle,
  FieldContent,
  FieldDescription,
  FieldError,
} from "@/components/field";`,

    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "basic-field",

      title: "Basic Field",

      description:
        "Displays a label, content region and helper description using the shared Field context.",

      previewKey: "field-basic",

      code: defaultExampleCode,
    },

    {
      id: "field-with-error",

      title: "Field Validation",

      description:
        "Shows validation feedback using FieldError while maintaining consistent field structure.",

      previewKey: "field-error",

      code: `<Field id="password" error="Password must contain at least 8 characters">
  <FieldTitle>Password</FieldTitle>

  <FieldContent>
    <input
      id="password"
      type="password"
      className="w-full rounded-md border border-border px-3 py-2"
    />
  </FieldContent>

  <FieldError />
</Field>`,
    },
  ],

  props: [
    {
      name: "Field.id",
      type: "string",
      defaultValue: "undefined",
      description:
        "Unique identifier used to associate labels, descriptions and error messages with field content.",
    },
    {
      name: "Field.error",
      type: "string",
      defaultValue: "undefined",
      description:
        "Validation message displayed through FieldError when present.",
    },
    {
      name: "Field.className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Additional utility classes applied to the root Field container.",
    },
    {
      name: "FieldTitle.className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Additional classes applied to the label element.",
    },
    {
      name: "FieldContent.className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Additional classes applied to the content wrapper element.",
    },
    {
      name: "FieldDescription.className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Additional classes applied to the helper text element.",
    },
    {
      name: "FieldError.className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Additional classes applied to the error message element.",
    },
  ],
};