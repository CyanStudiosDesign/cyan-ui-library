import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="w-full max-w-sm space-y-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
  <FieldLabel htmlFor="user-email">Email Address</FieldLabel>
  <input 
    id="user-email" 
    type="email" 
    placeholder="name@example.com"
    className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors"
  />
</div>`;

export const fieldLabelDoc: ComponentDoc = {
  slug: "field-label",
  title: "Field Label",
  description:
    "A lightweight, semantic form element wrapper built to enforce consistent design-system spacing metrics and native HTML access keys.",

  installation: {
    command: "cyan add field-label",
    manual: [
      "Copy the field-label component file into your components/ui directory.",
      "Ensure your theme definitions include the core text-fg system color variable mapping.",
    ],
  },

  usage: {
    importCode: `import { FieldLabel } from "@/components/ui/field-label";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "input-pairing",
      title: "Input Text Pairing",
      description: "Demonstrates basic input control pairing using identical htmlFor parameters to provide clear access mappings for screen reader layouts.",
      previewKey: "field-label-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "htmlFor",
      type: "string",
      description: "The native DOM element identifier string linking the label focus target directly to an underlying input or select field node.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description: "The primary descriptive string text content or visual indicator markers rendered inside the label boundary.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Additional CSS class strings merged onto the component tag using the cn() layout utility helper.",
    },
  ],
};
