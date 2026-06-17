import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import ScrollArea from "@/components/ui/scrollArea/ScrollArea";

export default function ScrollAreaDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <ScrollArea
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
      />
    </div>
  );
}`;

export const scrollAreaDoc: ComponentDoc = {
  slug: "scroll-area",
  title: "Scroll Area",
  description:
    "A clean vertical scroll container used to present densely packed text rows or list logs within a fixed-height box layout gracefully.",

  installation: {
    command: "cyan add scroll-area",
    manual: [
      "Copy the scroll-area component file directly into your local components/ui directory.",
      "Verify your theme tokens declare your base border styles and foreground text metrics cleanly.",
    ],
  },

  usage: {
    importCode: `import ScrollArea from "@/components/ui/scrollArea/ScrollArea";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "scroll-area-default",
      title: "Default Version Tags List",
      description: "Standard base container displaying release tracking tag metrics inside a compact vertical layout.",
      previewKey: "scroll-area-default",
      code: `import ScrollArea from "@/components/ui/scrollArea/ScrollArea";

export default function ScrollAreaDefaultDemo() {
  return (
    <div className="">
      <ScrollArea
        title="Tags"
        items={[
          "v1.2.0-beta.50",
          "v1.2.0-beta.49",
          "v1.2.0-beta.48",
          "v1.2.0-beta.47",
          "v1.2.0-beta.46",
          "v1.2.0-beta.45",
        ]}
        height="240px"
      />
    </div>
  );
}`,
    },
    {
      id: "scroll-area-releases",
      title: "Release Production History",
      description: "An isolated logging stream showcasing historical semantic version benchmarks with explicit scrolling threshold metrics.",
      previewKey: "scroll-area-releases",
      code: `import ScrollArea from "@/components/ui/scrollArea/ScrollArea";

export default function ScrollAreaReleasesDemo() {
  return (
    <div className="">
      <ScrollArea
        title="Release History"
        items={[
          "v2.0.0",
          "v1.9.8",
          "v1.9.7",
          "v1.9.6",
          "v1.9.5",
          "v1.9.4",
          "v1.9.3",
          "v1.9.2",
        ]}
        height="240px"
      />
    </div>
  );
}`,
    },
    {
      id: "scroll-area-dependencies",
      title: "Package Dependency Tracking Matrix",
      description: "Demonstrates how text string list parameters render cleanly within dedicated box constraint structures.",
      previewKey: "scroll-area-dependencies",
      code: `import ScrollArea from "@/components/ui/scrollArea/ScrollArea";

export default function ScrollAreaDependenciesDemo() {
  return (
    <div className="">
      <ScrollArea
        title="Dependencies"
        items={[
          "react",
          "next",
          "tailwindcss",
          "typescript",
          "framer-motion",
          "radix-ui",
          "clsx",
          "lucide-react",
        ]}
        height="240px"
      />
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "items",
      type: "string[]",
      description: "An array of text string options to load and display cleanly inside the scroll list grid matrix.",
    },
    {
      name: "title",
      type: "string",
      description: "An optional header descriptive label written in tiny capitals at the topmost margin line of the container box.",
    },
    {
      name: "height",
      type: "string",
      defaultValue: '"300px"',
      description: "The strict physical height layout limit (such as 240px or 20rem) applied to the box container frame track before scroll bars show up.",
    },
  ],
};