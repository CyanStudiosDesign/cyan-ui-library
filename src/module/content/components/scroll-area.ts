import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<ScrollArea
  title="Tags"
  items={[
    "v1.2.0-beta.50",
    "v1.2.0-beta.49",
    "v1.2.0-beta.48",
    "v1.2.0-beta.47",
    "v1.2.0-beta.46",
    "v1.2.0-beta.45"
  ]}
  height="240px"
/>`;

export const scrollAreaDoc: ComponentDoc = {
  slug: "scroll-area",
  title: "Scroll Area",
  description:
    "A clean vertical overflow containment area built with native micro-scroll physics to present densely packed list logs gracefully within layout grids.",

  installation: {
    command: "cyan add scroll-area",
    manual: [
      "Copy the scroll-area component file into your components/ui directory.",
      "Verify your theme tokens declare your base border styles and foreground text metrics cleanly.",
    ],
  },

  usage: {
    importCode: `import ScrollArea from "@/components/ui/scroll-area";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "overflow-list",
      title: "Overflow List Box",
      description: "Demonstrates standard item grouping. Features clean inline flex lines punctuated by continuous base dividing borders that contain spillover content effortlessly.",
      previewKey: "scroll-area-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "items",
      type: "string[]",
      description: "The primary sequential data collection array containing the explicit text string records populated into the overflow list matrix grid.",
    },
    {
      name: "title",
      type: "string",
      description: "An optional persistent category label or section heading pinned to the uppermost boundary corner of the container box.",
    },
    {
      name: "height",
      type: "string",
      defaultValue: '"300px"',
      description: "Controls the exact dimensional baseline height of the canvas frame track before clipping masks and scroll behaviors initialize.",
    },
  ],
};
