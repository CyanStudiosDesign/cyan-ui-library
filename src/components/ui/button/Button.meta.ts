import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `export default function ButtonDemo() {
  return (
    <Button>Save Changes</Button>
  );
}`;

export const buttonMeta: ComponentMeta = {
  slug: "button",
  title: "Button",
  category: "display",
  description:
    "An interactive button used to submit forms, open dialogs, or trigger standalone operations across your application.",

  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },

  installation: {
    manual: [
      "Copy src/components/ui/button, src/lib/cn.ts, and src/motion/{wavy.ts,useWavyMotion.ts,WavyMergeGroup.tsx}.",
      "Ensure your global CSS file includes your design system tokens (e.g., focus-ring-visible, bg-primary).",
    ],
  },

  usage: {
    importCode: `import { Button } from "@/components/ui/button";`,
    exampleCode: defaultExampleCode,
  },

  playground: {
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        defaultValue: "primary",
        options: [
          ["primary", "Primary"],
          ["outline", "Outline"],
          ["ghost", "Ghost"],
          ["subtle", "Subtle"],
          ["success", "Success"],
          ["warning", "Warning"],
          ["info", "Info"],
          ["danger", "Danger"],
          ["link", "Link"],
        ],
      },
      {
        type: "select",
        name: "size",
        label: "Size",
        defaultValue: "md",
        options: [
          ["sm", "Small (sm)"],
          ["md", "Medium (md)"],
          ["lg", "Large (lg)"],
          ["icon", "Icon"],
        ],
      },
      {
        type: "boolean",
        name: "wavy",
        label: "Wavy motion",
        defaultValue: true,
      },
      {
        type: "select",
        name: "sound",
        label: "Sound",
        defaultValue: "hush",
        options: [
          ["hush", "Hush"],
          ["wave", "Wave"],
          ["flux", "Flux"],
          ["none", "None"],
        ],
      },
      {
        type: "boolean",
        name: "disabled",
        label: "Disabled",
        defaultValue: false,
      },
    ],
    code: (values, importCode) => {
      const props = [
        values.variant && values.variant !== "primary"
          ? `variant="${values.variant}"`
          : "",
        values.size && values.size !== "md" ? `size="${values.size}"` : "",
        values.wavy === "true" ? "wavy" : "",
        values.sound && values.sound !== "hush" ? `sound="${values.sound}"` : "",
        values.disabled === "true" ? "disabled" : "",
        values.size === "icon" ? 'aria-label="Add project"' : "",
      ].filter(Boolean);
      const attrs = props.length ? ` ${props.join(" ")}` : "";
      const children = values.size === "icon" ? "＋" : "Save changes";
      return `${importCode}\n\n<Button${attrs}>${children}</Button>`;
    },
  },

  examples: [
    {
      id: "core-variants",
      title: "Core Style Variants",
      description:
        "Four core button variants all enabled with wavy hover, press, and pull spring physics.",
      demo: "CoreVariants",
      code: `import { Button } from "@/components/ui/button";

export default function ButtonVariantsGroup() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button wavy variant="primary">Primary Action</Button>
      <Button wavy variant="outline">Outline Choice</Button>
      <Button wavy variant="ghost">Ghost Option</Button>
      <Button wavy variant="subtle">Subtle Box</Button>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "variant",
      type: '"primary" | "outline" | "ghost" | "subtle" | "danger" | "link" | "info" | "success" | "warning"',
      defaultValue: '"primary"',
      description:
        "Selects the background layout style, outer frame outline, and text accent color parameters.",
    },
    {
      name: "size",
      type: '"sm" | "md" | "lg" | "icon"',
      defaultValue: '"md"',
      description:
        "Controls component proportions, shifting structural values between compact, default medium, large, or square icon paddings.",
    },
    {
      name: "children",
      type: "React.ReactNode",
      description:
        "The string content labels, icons, or custom layout elements placed inside the clickable frame.",
    },
    {
      name: "wavy",
      type: "boolean",
      defaultValue: "false",
      description:
        "Adds the shared hover, press, pull, and release spring. Respects reduced motion.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description:
        "Stops all click interactions, blocks element focus tabs, and locks the visual presentation in an inactive state.",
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
