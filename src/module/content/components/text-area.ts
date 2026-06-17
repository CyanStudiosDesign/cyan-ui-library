import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function TextareaDemo() {
  return (
    <div className="w-full max-w-xl rounded-xl border border-border bg-surface p-6 mx-auto">
      <Textarea />
    </div>
  );
}`;

export const textareaDoc: ComponentDoc = {
  slug: "text-area",
  title: "Text Area",
  description:
    "A multiline text input component that automatically expands its height to fit the text typed inside it, capped at a maximum layout threshold limit.",

  installation: {
    command: "cyan add text-area",
    manual: [
      "Copy the textarea component file directly into your local components/ui directory.",
      "Verify that your local theme definitions include the core border, bg-canvas, and text-fg-muted design token variables.",
    ],
  },

  usage: {
    importCode: `import { Textarea } from "@/components/ui/text-area/Textarea";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "textarea-default",
      title: "Default Text Area Box",
      description: "Standard multiline auto-expanding field framework embedded inside an enclosed surface panel canvas.",
      previewKey: "textarea-default",
      code: `import { Textarea } from "@/components/ui/text-area/Textarea";

export default function TextareaDefaultDemo() {
  return (
    <div className="w-full max-w-xl rounded-xl border border-border bg-surface p-6 mx-auto">
      <Textarea />
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Type your message here..."',
      description:
        "The ghost background description copy visible in the text block before the user types a value.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description:
        "Custom style override strings passed directly onto the underlying HTML textarea element via the standard cn() merge tool.",
    },
  ],
};