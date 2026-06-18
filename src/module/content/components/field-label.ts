import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function FieldLabelDemo() {
  return (
    <div className="w-full max-w-sm space-y-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
      <FieldLabel htmlFor="user-email">Email Address</FieldLabel>
      <input 
        id="user-email" 
        type="email" 
        placeholder="name@example.com"
        className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors"
      />
    </div>
  );
}`;

export const fieldLabelDoc: ComponentDoc = {
  slug: "field-label",
  title: "Field Label",
  description:
    "A simple text label for form inputs. It connects directly with inputs using native HTML attributes to help screen readers and ensure proper spacing across all your forms.",

  installation: {
    command: "cyan add field-label",
    manual: [
      "Copy the field-label component file directly into your local components/ui directory.",
      "Ensure your global theme definitions include the core text-fg system color variable mapping.",
    ],
  },

  usage: {
    importCode: `import { FieldLabel } from "@/components/ui/field-label";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "input-pairings",
      title: "Form Field Pairings",
      description: "Bundled layouts showing standard text input fields alongside custom utility styling variants.",
      previewKey: "field-label-pairings",
      code: `import { FieldLabel } from "@/components/ui/field-label";

export default function FieldLabelPairingsGroup() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      {/* Category 1: Standard Text Field Pairing */}
      <div className="flex flex-col">
        <FieldLabel htmlFor="user-name">Full Name</FieldLabel>
        <input 
          id="user-name" 
          type="text" 
          placeholder="John Doe"
          className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors"
        />
      </div>

      {/* Category 2: Styled Variant Overriding Default Colors */}
      <div className="flex flex-col">
        <FieldLabel htmlFor="user-token" className="text-primary font-bold">
          Security Access Token
        </FieldLabel>
        <input 
          id="user-token" 
          type="password" 
          placeholder="••••••••"
          className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors"
        />
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "htmlFor",
      type: "string",
      description:
        "The unique ID of the input field this label belongs to. Clicking the text will automatically place focus onto that linked element.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description:
        "The string text, description, or indicator symbols to display inside the label boundary.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style rules appended to the element wrapper layer using the standard cn() template utility.",
    },
  ],
};