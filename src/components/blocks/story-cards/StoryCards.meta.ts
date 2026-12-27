import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { StoryCards } from "@/components/blocks/story-cards";

const items = [
  { id: "1", title: "Slider", badge: "Featured", content: <div>Slider Preview</div> },
  { id: "2", title: "Radial Chart", badge: "New", content: <div>Chart Preview</div> },
];

export default function StoryCardsDemo() {
  return <StoryCards heading="What's New" items={items} />;
}`;

export const storyCardsMeta: ComponentMeta = {
  slug: "story-cards",
  title: "Story Cards",
  category: "blocks",
  description:
    "Auto-advancing story showcase card with thin segmented progress bars, pause-on-hover, and instant slide selection.",
  installation: { command: "cyan ui story-cards" },
  dependencies: { packages: ["clsx", "lucide-react", "tailwind-merge"] },
  usage: {
    importCode: `import { StoryCards } from "@/components/blocks/story-cards";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "boolean", name: "autoPlay", label: "Auto Play", defaultValue: true },
      { type: "range", name: "duration", label: "Duration (ms)", defaultValue: 4000, min: 1500, max: 8000, step: 500 },
    ],
    code: (values, importCode) => {
      const props = [
        values.autoPlay === "false" ? "autoPlay={false}" : "",
        values.duration && values.duration !== "4000" ? `duration={${values.duration}}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<StoryCards heading="What's New" items={items}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "items", type: "StoryCardItem[]", description: "Array of story slides with id, title, optional badge/href, and content." },
    { name: "heading", type: "string", description: "Optional uppercase heading above the story card." },
    { name: "duration", type: "number", defaultValue: "4000", description: "Duration in milliseconds for each story slide." },
    { name: "autoPlay", type: "boolean", defaultValue: "true", description: "Automatically advances through slides." },
    { name: "pauseOnHover", type: "boolean", defaultValue: "true", description: "Pauses progress when hovered." },
  ],
};
