import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { LikeButton } from "@/components/effect/like-button";

export default function LikeButtonDemo() {
  return <LikeButton showCount count={128} />;
}`;

export const likeButtonMeta: ComponentMeta = {
  slug: "like-button",
  title: "Like Button",
  category: "inputs",
  description:
    "Tactile heart-burst like button with expanding radial ring, staggered confetti particles, and spring pop.",
  installation: { command: "cyan ui like-button" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { LikeButton } from "@/components/effect/like-button";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "size",
        label: "Size",
        defaultValue: "md",
        options: [
          ["sm", "Small"],
          ["md", "Medium"],
          ["lg", "Large"],
        ],
      },
      { type: "boolean", name: "showCount", label: "Show Count", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        values.size && values.size !== "md" ? `size="${values.size}"` : "",
        values.showCount !== "false" ? "showCount count={128}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<LikeButton${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "liked", type: "boolean", description: "Controlled liked state." },
    { name: "defaultLiked", type: "boolean", defaultValue: "false", description: "Initial uncontrolled liked state." },
    { name: "onLikedChange", type: "(liked: boolean) => void", description: "Fired when liked state toggles." },
    { name: "count", type: "number", description: "Optional base like count." },
    { name: "showCount", type: "boolean", defaultValue: "false", description: "Displays the like count next to the heart." },
    { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Button size." },
  ],
};
