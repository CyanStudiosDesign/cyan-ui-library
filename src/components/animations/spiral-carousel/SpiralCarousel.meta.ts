import type { ComponentMeta } from "@/registry/types";

const importCode = `import { SpiralCarousel } from "@/components/animations/spiral-carousel";`;
const exampleCode = `<div className="h-[540px] w-full overflow-hidden rounded-2xl">
  <SpiralCarousel
    angleStep={43}
    rotation={180}
    distortion={3}
    lean={0.35}
    onSelectItem={(index, item) => console.log(index, item.title)}
  />
</div>`;

export const spiralCarouselMeta: ComponentMeta = {
  slug: "spiral-carousel",
  title: "Spiral Carousel",
  category: "animate",
  gridSpan: "2x2",
  isNew: true,
  description:
    "An interactive WebGL2 3D spiral showcase with drag/wheel/keyboard navigation, dynamic card folding, chromatic velocity split, and an expandable detail drawer.",
  installation: { command: "cyan ui spiral-carousel" },
  dependencies: { packages: ["ogl", "clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "aspectRatio",
        label: "Aspect Ratio",
        defaultValue: "1.3333",
        options: [
          ["1.3333", "4:3"],
          ["1.7778", "16:9"],
          ["1", "1:1"],
          ["0.8", "4:5"],
        ],
      },
      {
        type: "boolean",
        name: "showCounter",
        label: "Show Counter",
        defaultValue: true,
      },
      {
        type: "range",
        name: "angleStep",
        label: "Angle Step",
        defaultValue: 43,
        min: 20,
        max: 70,
        step: 1,
      },
      {
        type: "range",
        name: "rotation",
        label: "Twist Rotation",
        defaultValue: 180,
        min: 0,
        max: 360,
        step: 10,
      },
      {
        type: "range",
        name: "distortion",
        label: "Distortion",
        defaultValue: 3,
        min: 0,
        max: 8,
        step: 0.5,
      },
      {
        type: "range",
        name: "lean",
        label: "Velocity Lean",
        defaultValue: 0.35,
        min: 0,
        max: 1,
        step: 0.05,
      },
    ],
    code: (values, imports) => {
      const aspectRatio = Number(values.aspectRatio ?? 1.3333);
      const showCounter = values.showCounter !== "false";
      const angleStep = Number(values.angleStep ?? 43);
      const rotation = Number(values.rotation ?? 180);
      const distortion = Number(values.distortion ?? 3);
      const lean = Number(values.lean ?? 0.35);

      return `${imports}

<div className="h-[540px] w-full overflow-hidden rounded-2xl">
  <SpiralCarousel
    aspectRatio={${aspectRatio}}
    showCounter={${showCounter}}
    angleStep={${angleStep}}
    rotation={${rotation}}
    distortion={${distortion}}
    lean={${lean}}
  />
</div>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Default",
      demo: "DefaultPreview",
      code: exampleCode,
    },
  ],
  props: [
    {
      name: "items",
      type: "SpiralItem[]",
      defaultValue: "DEFAULT_SPIRAL_ITEMS",
      description:
        "Array of items with title, headline, accent color, optional image src, description, overview, and outcome.",
    },
    {
      name: "aspectRatio",
      type: "number",
      defaultValue: "1.3333 (4:3)",
      description: "Width-to-height aspect ratio of the cards.",
    },
    {
      name: "showCounter",
      type: "boolean",
      defaultValue: "true",
      description: "Toggle the index counter in the bottom-right corner.",
    },
    {
      name: "angleStep",
      type: "number",
      defaultValue: "43",
      description: "Degrees between neighbouring cards along the spiral.",
    },
    {
      name: "rotation",
      type: "number",
      defaultValue: "180",
      description: "Twist angle in degrees for the 3D card fold curve.",
    },
    {
      name: "distortion",
      type: "number",
      defaultValue: "3",
      description: "Per-vertex wave distortion factor.",
    },
    {
      name: "lean",
      type: "number",
      defaultValue: "0.35",
      description: "Velocity-based lean intensity during drag and scroll.",
    },
    {
      name: "actionLabel",
      type: "string",
      defaultValue: '"Explore project"',
      description: "Label for the action button inside the focused detail panel.",
    },
    {
      name: "onSelectItem",
      type: "(index: number, item: SpiralItem) => void",
      defaultValue: "-",
      description: "Callback invoked when the detail panel action button is clicked.",
    },
    {
      name: "pageControlled",
      type: "boolean",
      defaultValue: "false",
      description: "Delegate scroll control to the parent page via onScrollSyncReady.",
    },
  ],
};
