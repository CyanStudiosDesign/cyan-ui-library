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
        defaultValue: false,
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
        "Bundled examples of common structural looks, including primary actions, bordered alternative selections, clean ghosts, and subtle secondary boxes.",
      demo: "CoreVariants",
      code: `import { Button } from "@/components/ui/button";

export default function ButtonVariantsGroup() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* 1. Primary - Main action on a page */}
      <Button wavy variant="primary">Primary Action</Button>

      {/* 2. Outline - Secondary neutral action */}
      <Button wavy variant="outline">Outline Choice</Button>

      {/* 3. Ghost - Low-emphasis background-free option */}
      <Button wavy variant="ghost">Ghost Option</Button>

      {/* 4. Subtle - Soft background accent */}
      <Button wavy variant="subtle">Subtle Box</Button>
    </div>
  );
}`,
    },
    {
      id: "semantic-variants",
      title: "Status & Link Choices",
      description:
        "A category covering system response buttons such as confirmation states, cautionary tones, info links, or destructive blocks.",
      demo: "SemanticVariants",
      code: `import { Button } from "@/components/ui/button";

export default function ButtonSemanticGroup() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* 1. Success - Confirm positive operations */}
      <Button wavy variant="success">Approve Progress</Button>

      {/* 2. Warning - Cautionary actions */}
      <Button wavy variant="warning">Review Warnings</Button>

      {/* 3. Info - Informational resources */}
      <Button wavy variant="info">Learn Details</Button>

      {/* 4. Danger - Irreversible destructive commands */}
      <Button wavy variant="danger">Delete Account</Button>

      {/* 5. Link - Minimal anchor style */}
      <Button wavy variant="link">Read Terms</Button>
    </div>
  );
}`,
    },
    {
      id: "sizes-and-states",
      title: "Sizing Options & Disabled View",
      description:
        "Bundled views displaying size proportions alongside a greyed-out deactivated layout.",
      demo: "SizesAndStates",
      code: `import { Button } from "@/components/ui/button";

export default function ButtonSizesStatesGroup() {
  return (
    <div className="flex flex-col gap-6">
      {/* Category 1: Standard Heights & Icon Blocks */}
      <div className="flex flex-wrap items-center gap-4">
        <Button wavy size="sm">Small (sm)</Button>
        <Button wavy size="md">Medium (md)</Button>
        <Button wavy size="lg">Large (lg)</Button>
        <Button wavy size="icon" aria-label="Add project">＋</Button>
      </div>

      {/* Category 2: Turned Off / Deactivated state */}
      <div className="flex flex-wrap items-center gap-4">
        <Button wavy disabled variant="primary">Locked Main</Button>
        <Button wavy disabled variant="outline">Locked Outline</Button>
      </div>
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
