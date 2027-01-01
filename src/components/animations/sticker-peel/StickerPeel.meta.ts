import type { ComponentMeta } from "@/registry/types";

const importCode = `import { ElasticSticker } from "@/components/animations/sticker-peel";`;
const exampleCode = `<ElasticSticker
  src="/stickers/cyan-ui.png"
  alt="Cyan UI Sticker"
  width={200}
  finish="holo"
  hoverPeel={0.5}
  elasticity={0.5}
/>`;

export const stickerPeelMeta: ComponentMeta = {
  slug: "sticker-peel",
  title: "Sticker Peel",
  category: "animate",
  isNew: true,
  description:
    "A WebGL-powered elastic die-cut sticker with cylindrical corner peel, gloss/matte/holographic vinyl finishes, spring physics, and drag-and-drop.",
  installation: { command: "cyan ui sticker-peel" },
  dependencies: { packages: [] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "finish",
        label: "Finish",
        defaultValue: "gloss",
        options: [
          ["gloss", "Gloss"],
          ["matte", "Matte"],
          ["holo", "Holo"],
        ],
      },
      {
        type: "range",
        name: "hoverPeel",
        label: "Hover Peel",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.05,
      },
      {
        type: "range",
        name: "elasticity",
        label: "Elasticity",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.05,
      },
      {
        type: "range",
        name: "sheen",
        label: "Sheen",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.05,
      },
      {
        type: "range",
        name: "shadow",
        label: "Shadow",
        defaultValue: 0.5,
        min: 0,
        max: 1,
        step: 0.05,
      },
      {
        type: "range",
        name: "border",
        label: "Border (px)",
        defaultValue: 8,
        min: 0,
        max: 18,
        step: 1,
      },
      {
        type: "color",
        name: "borderColor",
        label: "Border Color",
        defaultValue: "#ffffff",
      },
      {
        type: "boolean",
        name: "draggable",
        label: "Draggable",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "snapBack",
        label: "Snap Back",
        defaultValue: false,
      },
    ],
    code: (values, imports) => {
      const finish = values.finish ?? "gloss";
      const hoverPeel = Number(values.hoverPeel ?? 0.5);
      const elasticity = Number(values.elasticity ?? 0.5);
      const sheen = Number(values.sheen ?? 0.5);
      const shadow = Number(values.shadow ?? 0.5);
      const border = Number(values.border ?? 8);
      const borderColor = values.borderColor ?? "#ffffff";
      const draggable = values.draggable !== "false";
      const snapBack = values.snapBack === "true";
      return `${imports}

<ElasticSticker
  src="/stickers/cyan-ui.png"
  width={160}
  finish="${finish}"
  hoverPeel={${hoverPeel}}
  elasticity={${elasticity}}
  sheen={${sheen}}
  shadow={${shadow}}
  border={${border}}
  borderColor="${borderColor}"
  draggable={${draggable}}
  snapBack={${snapBack}}
/>`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode },
  ],
  props: [
    { name: "src", type: "string", defaultValue: "-", description: "Image or SVG URL for the sticker face." },
    { name: "width", type: "number", defaultValue: "300", description: "Sticker width in pixels." },
    { name: "finish", type: '"gloss" | "matte" | "holo"', defaultValue: '"gloss"', description: "Surface vinyl shader finish." },
    { name: "hoverPeel", type: "number", defaultValue: "0.5", description: "Corner peel depth on pointer hover (0–1)." },
    { name: "elasticity", type: "number", defaultValue: "0.5", description: "Spring bounce and tilt responsiveness (0–1)." },
    { name: "sheen", type: "number", defaultValue: "0.5", description: "Specular highlight or holographic intensity (0–1)." },
    { name: "shadow", type: "number", defaultValue: "0.5", description: "Soft drop shadow opacity (0–1)." },
    { name: "border", type: "number", defaultValue: "8", description: "Die-cut or rounded sticker border thickness in pixels." },
    { name: "borderColor", type: "string", defaultValue: '"#ffffff"', description: "Sticker border color." },
    { name: "draggable", type: "boolean", defaultValue: "true", description: "Allow dragging with pointer or arrow keys." },
    { name: "snapBack", type: "boolean", defaultValue: "false", description: "Return to defaultPosition on release." },
  ],
};
