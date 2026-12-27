import type { ComponentMeta } from "@/registry/types";

export const wavyChipsMeta: ComponentMeta = {
  slug: "wavy-chips",
  title: "Wavy Chips",
  category: "inputs",
  isNew: true,
  gridSpan: "1x2",
  description:
    "Selectable filter chips with a click-triggered wavy spring pill that glides and squishes between options.",
  installation: {
    command: "cyan ui wavy-chips",
    manual: [
      "Copy src/components/ui/wavy-chips and src/motion/wavy.ts into your project.",
    ],
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: 'import { WavyChips } from "@/components/ui/wavy-chips";',
    exampleCode: `<WavyChips
  items={[
    { value: "all", label: "All" },
    { value: "blocks", label: "Blocks" },
    { value: "inputs", label: "Inputs" },
  ]}
/>`,
  },
  playground: {
    controls: [
      {
        type: "range",
        name: "smoothness",
        label: "Smoothness",
        defaultValue: 0.45,
        min: 0,
        max: 1,
        step: 0.05,
      },
    ],
    code: (values, importCode) =>
      `${importCode}\n\n<WavyChips items={items} smoothness={${values.smoothness}} />`,
  },
  examples: [
    {
      id: "default",
      title: "Default Wavy Chips",
      description: "Click-driven spring indicator across filter chips.",
      demo: "DefaultPreview",
      code: `<WavyChips items={items} defaultValue="all" />`,
    },
  ],
  props: [
    {
      name: "items",
      type: "WavyChipItem[]",
      description: "Array of chip items with value, label, and optional disabled.",
    },
    {
      name: "value",
      type: "string",
      defaultValue: "undefined",
      description: "Controlled selected chip value.",
    },
    {
      name: "defaultValue",
      type: "string",
      defaultValue: "first enabled item",
      description: "Initial selected value when uncontrolled.",
    },
    {
      name: "onValueChange",
      type: "(value: string, item: WavyChipItem) => void",
      defaultValue: "undefined",
      description: "Called when a chip is clicked.",
    },
    {
      name: "smoothness",
      type: "number",
      defaultValue: "0.45",
      description: "Spring smoothness from 0 (snappy) to 1 (fluid).",
    },
    {
      name: "volume",
      type: "number",
      defaultValue: "undefined",
      description: "Sound volume multiplier (0..1) on chip click.",
    },
  ],
};
