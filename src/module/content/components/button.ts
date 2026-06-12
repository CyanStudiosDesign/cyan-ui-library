import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Button>Save Changes</Button>`;

const outlineExampleCode = `<Button variant="outline">Cancel</Button>`;

const dangerExampleCode = `<Button variant="danger">Delete Account</Button>`;

const sizesExampleCode = `<div className="flex items-center gap-4">
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
  <Button size="icon" aria-label="Add item">＋</Button>
</div>`;

const disabledExampleCode = `<Button disabled>Disabled Action</Button>`;

export const buttonDoc: ComponentDoc = {
  slug: "button",
  title: "Button",
  description:
    "A foundational button component for triggering actions, supporting multiple visual variants, sizes, and states.",

  installation: {
    command: "cyan add button",
    manual: [
      "Copy the button component file into your components/ui directory.",
      "Ensure your global CSS includes your design system utility tokens (e.g., focus-ring-visible, bg-primary).",
    ],
  },

  usage: {
    importCode: `import { Button } from "@/components/ui/button";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "default",
      title: "Primary",
      description: "The default high-emphasis style used for the primary action on a page.",
      previewKey: "button-default",
      code: defaultExampleCode,
    },
    {
      id: "outline",
      title: "Outline",
      description: "A secondary, neutral bordered button style designed for lower-emphasis actions.",
      previewKey: "button-outline",
      code: outlineExampleCode,
    },
    {
      id: "danger",
      title: "Destructive",
      description: "Used specifically for high-risk or destructive actions, such as deleting data.",
      previewKey: "button-danger",
      code: dangerExampleCode,
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Includes small, medium, large, and square icon-only scaling variants.",
      previewKey: "button-sizes",
      code: sizesExampleCode,
    },
    {
      id: "disabled",
      title: "Disabled State",
      description: "Prevents interactions and shifts visual styling to clearly indicate an inactive state.",
      previewKey: "button-disabled",
      code: disabledExampleCode,
    },
  ],

  props: [
    {
      name: "variant",
      type: '"primary" | "outline" | "ghost" | "subtle" | "danger" | "link" | "info" | "success" | "warning"',
      defaultValue: '"primary"',
      description: "Controls the background, border, and typography color layout tokens.",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "icon"',
      defaultValue: '"md"',
      description: "Determines the sizing layout scale, target height, padding, and font metrics.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description: "The component label, string content, or element layouts inside the button frame.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "When true, disables interactions and applies the native disabled DOM attributes.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Additional CSS class strings merged onto the button tag using the cn() utility.",
    },
  ],
};
