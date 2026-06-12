import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Textarea />`;

export const textareaDoc: ComponentDoc = {
  slug: "text-area",
  title: "Text Area",
  description:
    "A responsive multiline text entry component displaying a stacked layout configuration of enabled interactive forms and disabled placeholder states.",

  installation: {
    command: "cyan add text-area",
    manual: [
      "Copy the textarea component primitive file into your components/ui directory.",
      "Verify that your design system colors define the border, bg-canvas, and text-fg-muted tokens cleanly.",
    ],
  },

  usage: {
    importCode: `import { Textarea } from "@/components/ui/textarea";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "state-comparison",
      title: "Interactive & Disabled States",
      description: "Renders both operational states stacked vertically, demonstrating custom focus shadows and dim opacity overrides natively inside the layout flow.",
      previewKey: "textarea-basic",
      code: defaultExampleCode,
    },
  ],

  props: [],
};