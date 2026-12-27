import type { ComponentMeta } from "@/registry/types";

const importCode = `import { FluidMenu } from "@/components/ui/fluid-menu";`;
const exampleCode = `<FluidMenu
  corner="top"
  direction="bottom"
  blobCount={5}
  centerSize={56}
  blobSize={48}
  radius={160}
  angle={135}
  multiRings
  onSelect={(item) => console.log(item.label)}
/>`;

export const fluidMenuMeta: ComponentMeta = {
  slug: "fluid-menu",
  title: "Fluid Menu",
  category: "navigation",
  isNew: true,
  description:
    "A WebGL liquid button that splits into coloured drops with corner anchoring, predictable radius & angle control, electron-ring wrapping, custom icons/text, and per-blob click handlers.",
  installation: { command: "cyan ui fluid-menu" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "corner",
        label: "Corner",
        defaultValue: "center",
        options: [
          ["center", "Center"],
          ["top", "Top"],
          ["bottom", "Bottom"],
          ["left", "Left"],
          ["right", "Right"],
          ["top-left", "Top Left"],
          ["top-right", "Top Right"],
          ["bottom-left", "Bottom Left"],
          ["bottom-right", "Bottom Right"],
        ],
      },
      {
        type: "select",
        name: "direction",
        label: "Direction",
        defaultValue: "auto",
        options: [
          ["auto", "Auto (Inward)"],
          ["circle", "Circle"],
          ["bottom", "Bottom"],
          ["top", "Top"],
          ["right", "Right"],
          ["left", "Left"],
          ["bottom-right", "Bottom Right"],
          ["bottom-left", "Bottom Left"],
          ["top-right", "Top Right"],
          ["top-left", "Top Left"],
        ],
      },
      {
        type: "range",
        name: "blobCount",
        label: "Blobs",
        defaultValue: 5,
        min: 1,
        max: 7,
        step: 1,
      },
      {
        type: "range",
        name: "centerSize",
        label: "Center Size",
        defaultValue: 72,
        min: 48,
        max: 112,
        step: 4,
      },
      {
        type: "range",
        name: "blobSize",
        label: "Side Blob Size",
        defaultValue: 60,
        min: 40,
        max: 88,
        step: 4,
      },
      {
        type: "range",
        name: "radius",
        label: "Radius (px)",
        defaultValue: 128,
        min: 80,
        max: 220,
        step: 4,
      },
      {
        type: "range",
        name: "angle",
        label: "Angle (°)",
        defaultValue: 120,
        min: 45,
        max: 240,
        step: 15,
      },
      {
        type: "boolean",
        name: "multiRings",
        label: "Multi Rings",
        defaultValue: true,
      },
      { type: "text", name: "triggerLabel", label: "Button label", defaultValue: "Menu" },
    ],
    code: (values, imports) => {
      const props = [
        values.corner && values.corner !== "center" ? `corner="${values.corner}"` : "",
        values.direction && values.direction !== "auto" ? `direction="${values.direction}"` : "",
        values.blobCount && values.blobCount !== "7" ? `blobCount={${values.blobCount}}` : "",
        values.centerSize && values.centerSize !== "72" ? `centerSize={${values.centerSize}}` : "",
        values.blobSize && values.blobSize !== "60" ? `blobSize={${values.blobSize}}` : "",
        values.radius && values.radius !== "128" ? `radius={${values.radius}}` : "",
        values.angle && values.angle !== "120" ? `angle={${values.angle}}` : "",
        values.multiRings === "false" ? "multiRings={false}" : "",
        values.triggerLabel && values.triggerLabel !== "Menu"
          ? `triggerLabel="${values.triggerLabel}"`
          : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${imports}\n\n<FluidMenu${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [{ id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode }],
  props: [
    {
      name: "options",
      type: "FluidMenuOption[]",
      defaultValue: "7 options",
      description: "Items with label, hex color, icon or text/emoji, and optional onClick.",
    },
    {
      name: "blobCount",
      type: "number",
      defaultValue: "options.length",
      description: "Number of option blobs to render (1 to 7).",
    },
    {
      name: "centerSize",
      type: "number",
      defaultValue: "72",
      description: "Diameter in px of the center trigger blob.",
    },
    {
      name: "centerColor",
      type: "string",
      defaultValue: '"#64748b"',
      description: "Hex color of the center trigger blob.",
    },
    {
      name: "triggerIcon",
      type: "ReactNode",
      defaultValue: "-",
      description: "Custom icon or element rendered inside the center trigger blob.",
    },
    {
      name: "blobSize",
      type: "number",
      defaultValue: "60",
      description: "Diameter in px of the surrounding option blobs.",
    },
    {
      name: "radius",
      type: "number",
      defaultValue: "128",
      description: "Orbit radius in px from the center trigger blob to the first ring.",
    },
    {
      name: "angle",
      type: "number",
      defaultValue: "90 (corners) / 120 (cardinal)",
      description: "Arc angle in degrees for directional fan-out (e.g. 135).",
    },
    {
      name: "multiRings",
      type: "boolean",
      defaultValue: "true",
      description:
        "Wraps overflowing blobs into larger electron-style outer rings staggered in the inner ring's gaps.",
    },
    {
      name: "corner",
      type: '"center" | "top" | "bottom" | "left" | "right" | "top-left" | "top-right" | "bottom-left" | "bottom-right"',
      defaultValue: '"center"',
      description: "Anchors the trigger blob at the center, an edge, or a corner.",
    },
    {
      name: "direction",
      type: '"circle" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top" | "bottom" | "left" | "right"',
      defaultValue: "Auto (inward for corners, circle for center)",
      description: "Direction the option blobs fan out when opened.",
    },
    {
      name: "backdrop",
      type: "boolean",
      defaultValue: "false",
      description: "Renders a darkened blurred backdrop when open that blocks clicks to other elements.",
    },
    {
      name: "alwaysShowLabels",
      type: "boolean",
      defaultValue: "false",
      description: "Keeps option labels visible while open instead of only on hover.",
    },
    {
      name: "onSelect",
      type: "(option: FluidMenuOption) => void",
      defaultValue: "-",
      description: "Called when any option blob is clicked.",
    },
    {
      name: "triggerLabel",
      type: "string",
      defaultValue: '"Menu"',
      description: "Text on the closed button.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "-",
      description: "Classes for the container.",
    },
  ],
};
