import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { Like } from "@/components/effect/like-button";

export default function LikeButtonDemo() {
  return <Like start={1299} effect="Bloom" burst={50} />;
}`;

export const likeButtonMeta: ComponentMeta = {
  slug: "like-button",
  title: "Like Button",
  category: "inputs",
  isNew: true,
  description:
    "Odometer-rolling like button with per-digit carry transitions, Bloom hollow ring or Firework burst particles, and spring heart pop.",
  installation: { command: "cyan ui like-button" },
  dependencies: { packages: ["lucide-react", "clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { Like } from "@/components/effect/like-button";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "boolean",
        name: "showCount",
        label: "Show Count",
        defaultValue: false,
      },
      {
        type: "range",
        name: "start",
        label: "Count Value",
        defaultValue: 1299,
        min: 0,
        max: 5000,
        step: 1,
      },
      {
        type: "select",
        name: "effect",
        label: "Effect",
        defaultValue: "Bloom",
        options: [
          ["Bloom", "Bloom"],
          ["Firework", "Firework"],
        ],
      },
      {
        type: "range",
        name: "burst",
        label: "Burst",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 5,
      },
      {
        type: "select",
        name: "color",
        label: "Color",
        defaultValue: "Red",
        options: [
          ["Red", "Red"],
          ["Ink", "Ink"],
        ],
      },
      {
        type: "range",
        name: "corner",
        label: "Corner Radius",
        defaultValue: 22,
        min: 0,
        max: 22,
        step: 2,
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
    ],
    code: (values, importCode) => {
      const showCount = values.showCount === "true";
      const start = Number(values.start ?? 1299);
      const effect = values.effect ?? "Bloom";
      const burst = Number(values.burst ?? 50);
      const color = values.color ?? "Red";
      const corner = Number(values.corner ?? 22);
      const sound = values.sound ?? "hush";
      return `${importCode}

<Like
  showCount={${showCount}}
  start={${start}}
  effect="${effect}"
  burst={${burst}}
  color="${color}"
  corner={${corner}}
  sound="${sound}"
/>`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "start", type: "number", defaultValue: "1300", description: "Base count before liking (also accepts `count`)." },
    { name: "effect", type: '"Bloom" | "Firework"', defaultValue: '"Bloom"', description: "Particle burst animation style." },
    { name: "burst", type: "number", defaultValue: "50", description: "Particle flight distance (0–100)." },
    { name: "color", type: '"Red" | "Ink" | string', defaultValue: '"Red"', description: "Heart and ring accent color." },
    { name: "corner", type: "number", defaultValue: "22", description: "Pill corner radius in pixels (0–22)." },
    { name: "sound", type: '"hush" | "wave" | "flux" | "none"', defaultValue: '"hush"', description: "Sound profile on press." },
    { name: "volume", type: "number", defaultValue: "0.2", description: "Component volume multiplier (0–1)." },
  ],
};
