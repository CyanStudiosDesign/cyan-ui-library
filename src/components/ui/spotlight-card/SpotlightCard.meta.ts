import type { ComponentMeta } from "@/registry/types";

const importCode = `import { SpotlightCard } from "@/components/ui/spotlight-card";`;
const exampleCode = `<SpotlightCard spotlightColor="rgba(56, 189, 248, 0.22)" spotlightSize={360}>
  <h3 className="text-lg font-medium text-fg">Source-owned UI</h3>
  <p className="mt-2 text-sm text-fg-muted">
    Hover to reveal a smooth radial spotlight that tracks your cursor.
  </p>
</SpotlightCard>`;

export const spotlightCardMeta: ComponentMeta = {
  slug: "spotlight-card",
  title: "Spotlight Card",
  category: "display",
  isNew: true,
  description:
    "A surface card with a pointer-tracking radial spotlight glow built with Cyan theme tokens.",
  installation: { command: "cyan ui spotlight-card" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "range",
        name: "spotlightSize",
        label: "Spotlight Size",
        defaultValue: 360,
        min: 180,
        max: 560,
        step: 20,
      },
      {
        type: "select",
        name: "spotlightColor",
        label: "Spotlight Color",
        defaultValue: "rgba(56, 189, 248, 0.22)",
        options: [
          ["rgba(56, 189, 248, 0.22)", "Sky"],
          ["rgba(168, 85, 247, 0.22)", "Violet"],
          ["rgba(16, 185, 129, 0.22)", "Emerald"],
          ["rgba(244, 63, 94, 0.22)", "Rose"],
        ],
      },
    ],
    code: (values, imports) => {
      const size = Number(values.spotlightSize ?? 360);
      const color = values.spotlightColor ?? "rgba(56, 189, 248, 0.22)";
      return `${imports}

<SpotlightCard spotlightSize={${size}} spotlightColor="${color}">
  <h3 className="text-lg font-medium text-fg">Spotlight Card</h3>
  <p className="mt-2 text-sm text-fg-muted">Move your cursor across the card.</p>
</SpotlightCard>`;
    },
  },
  examples: [{ id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode }],
  props: [
    {
      name: "spotlightColor",
      type: "string",
      defaultValue: '"rgba(56, 189, 248, 0.22)"',
      description: "CSS color used for the radial spotlight gradient.",
    },
    {
      name: "spotlightSize",
      type: "number",
      defaultValue: "360",
      description: "Diameter of the radial spotlight in pixels.",
    },
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "-",
      description: "Card content rendered above the spotlight layer.",
    },
  ],
};
