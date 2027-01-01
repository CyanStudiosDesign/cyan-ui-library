import type { ComponentMeta } from "@/registry/types";

const importCode = `import { CardSwap } from "@/components/ui/card-swap";`;
const exampleCode = `<CardSwap
  cardDistance={52}
  verticalDistance={56}
  skewAmount={6}
  delay={4000}
  pauseOnHover
/>`;

export const cardSwapMeta: ComponentMeta = {
  slug: "card-swap",
  title: "Card Swap",
  category: "layout",
  gridSpan: "2x2",
  isNew: true,
  description:
    "A spring-physics 3D card deck with drag-to-flick gestures, hover spread, perspective parallax, and click-to-front card cycling.",
  installation: { command: "cyan ui card-swap" },
  dependencies: { packages: ["lucide-react"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "range",
        name: "cardDistance",
        label: "Card Distance",
        defaultValue: 52,
        min: 20,
        max: 90,
        step: 4,
      },
      {
        type: "range",
        name: "verticalDistance",
        label: "Vertical Offset",
        defaultValue: 56,
        min: 20,
        max: 90,
        step: 4,
      },
      {
        type: "range",
        name: "skewAmount",
        label: "Skew (deg)",
        defaultValue: 6,
        min: 0,
        max: 14,
        step: 1,
      },
      {
        type: "range",
        name: "speed",
        label: "Speed",
        defaultValue: 1,
        min: 0.4,
        max: 2.5,
        step: 0.1,
      },
      {
        type: "range",
        name: "bounce",
        label: "Bounce",
        defaultValue: 0.35,
        min: 0,
        max: 0.8,
        step: 0.05,
      },
      {
        type: "boolean",
        name: "draggable",
        label: "Draggable",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "pauseOnHover",
        label: "Pause on Hover",
        defaultValue: true,
      },
    ],
    code: (values, imports) => {
      const cardDistance = Number(values.cardDistance ?? 52);
      const verticalDistance = Number(values.verticalDistance ?? 56);
      const skewAmount = Number(values.skewAmount ?? 6);
      const speed = Number(values.speed ?? 1);
      const bounce = Number(values.bounce ?? 0.35);
      const draggable = values.draggable !== "false";
      const pauseOnHover = values.pauseOnHover !== "false";
      return `${imports}

<CardSwap
  cardDistance={${cardDistance}}
  verticalDistance={${verticalDistance}}
  skewAmount={${skewAmount}}
  speed={${speed}}
  bounce={${bounce}}
  draggable={${draggable}}
  pauseOnHover={${pauseOnHover}}
/>`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode },
  ],
  props: [
    {
      name: "items",
      type: "CardSwapItem[]",
      defaultValue: "DEFAULT_ITEMS",
      description: "Array of card items with title, image, and optional icon.",
    },
    {
      name: "cardDistance",
      type: "number",
      defaultValue: "60",
      description: "Horizontal offset between stacked cards in px.",
    },
    {
      name: "verticalDistance",
      type: "number",
      defaultValue: "70",
      description: "Vertical offset between stacked cards in px.",
    },
    {
      name: "skewAmount",
      type: "number",
      defaultValue: "6",
      description: "Skew angle in degrees for the 3D deck.",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "1",
      description: "Spring animation speed multiplier (0.1–4).",
    },
    {
      name: "bounce",
      type: "number",
      defaultValue: "0.35",
      description: "Spring bounce factor (0–1).",
    },
    {
      name: "draggable",
      type: "boolean",
      defaultValue: "true",
      description: "Enable pointer drag-to-flick on the front card.",
    },
    {
      name: "pauseOnHover",
      type: "boolean",
      defaultValue: "true",
      description: "Pause autoplay while hovering a card.",
    },
  ],
};
