import type { ComponentMeta } from "@/registry/types";

const importCode = `import { DriftWall } from "@/components/blocks/drift-wall";`;
const exampleCode = `<div className="h-[440px] w-full overflow-hidden">
  <DriftWall
    columns={5}
    tileWidth={200}
    tileHeight={132}
    speed={42}
    tilt={16}
    turn={-14}
  />
</div>`;

export const driftWallMeta: ComponentMeta = {
  slug: "drift-wall",
  title: "Drift Wall",
  category: "blocks",
  gridSpan: "2x2",
  isNew: true,
  description:
    "A 3D-tilted drifting photo wall with alternating column motion, pointer parallax, edge dissolve, and hover lift.",
  installation: { command: "cyan ui drift-wall" },
  dependencies: { packages: [] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "range",
        name: "columns",
        label: "Columns",
        defaultValue: 5,
        min: 2,
        max: 7,
        step: 1,
      },
      {
        type: "range",
        name: "speed",
        label: "Speed (px/s)",
        defaultValue: 42,
        min: 10,
        max: 100,
        step: 2,
      },
      {
        type: "select",
        name: "direction",
        label: "Direction",
        defaultValue: "up",
        options: [
          ["up", "Up"],
          ["down", "Down"],
        ],
      },
      {
        type: "range",
        name: "tilt",
        label: "Tilt (deg)",
        defaultValue: 16,
        min: -35,
        max: 35,
        step: 1,
      },
      {
        type: "range",
        name: "turn",
        label: "Turn (deg)",
        defaultValue: -14,
        min: -35,
        max: 35,
        step: 1,
      },
      {
        type: "range",
        name: "lift",
        label: "Hover Lift (px)",
        defaultValue: 64,
        min: 0,
        max: 120,
        step: 4,
      },
      {
        type: "range",
        name: "fade",
        label: "Edge Fade",
        defaultValue: 0.6,
        min: 0,
        max: 1,
        step: 0.05,
      },
      {
        type: "color",
        name: "overlayColor",
        label: "Overlay Tint",
        defaultValue: "#060010",
      },
      {
        type: "boolean",
        name: "grayscale",
        label: "Grayscale",
        defaultValue: false,
      },
      {
        type: "boolean",
        name: "pauseOnHover",
        label: "Pause on Hover",
        defaultValue: false,
      },
    ],
    code: (values, imports) => {
      const columns = Number(values.columns ?? 5);
      const speed = Number(values.speed ?? 42);
      const direction = values.direction ?? "up";
      const tilt = Number(values.tilt ?? 16);
      const turn = Number(values.turn ?? -14);
      const lift = Number(values.lift ?? 64);
      const fade = Number(values.fade ?? 0.6);
      const overlayColor = values.overlayColor ?? "#060010";
      const grayscale = values.grayscale === "true";
      const pauseOnHover = values.pauseOnHover === "true";
      return `${imports}

<div className="h-[440px] w-full overflow-hidden">
  <DriftWall
    columns={${columns}}
    speed={${speed}}
    direction="${direction}"
    tilt={${tilt}}
    turn={${turn}}
    lift={${lift}}
    fade={${fade}}
    overlayColor="${overlayColor}"
    grayscale={${grayscale}}
    pauseOnHover={${pauseOnHover}}
  />
</div>`;
    },
  },
  examples: [{ id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode }],
  props: [
    { name: "items", type: "DriftWallItem[]", defaultValue: "15 demo tiles", description: "Tiles to display. Each item has { image, title?, href? }." },
    { name: "columns", type: "number", defaultValue: "5", description: "Number of drifting columns." },
    { name: "tileWidth", type: "number", defaultValue: "200", description: "Width of each tile in pixels." },
    { name: "tileHeight", type: "number", defaultValue: "132", description: "Height of each tile in pixels." },
    { name: "gap", type: "number", defaultValue: "18", description: "Spacing between tiles and columns in pixels." },
    { name: "radius", type: "number", defaultValue: "14", description: "Corner radius of each tile in pixels." },
    { name: "tilt", type: "number", defaultValue: "16", description: "Perspective pitch of the wall (rotateX, degrees)." },
    { name: "turn", type: "number", defaultValue: "-14", description: "Perspective yaw of the wall (rotateY, degrees)." },
    { name: "roll", type: "number", defaultValue: "0", description: "In-plane rotation of the wall (rotateZ, degrees)." },
    { name: "perspective", type: "number", defaultValue: "1200", description: "Perspective distance in pixels — smaller is more dramatic." },
    { name: "depth", type: "number", defaultValue: "120", description: "How far the wall sits back from the viewer in pixels." },
    { name: "speed", type: "number", defaultValue: "42", description: "Base drift speed in pixels per second." },
    { name: "direction", type: "\"up\" | \"down\"", defaultValue: "\"up\"", description: "Primary drift direction; columns alternate around it." },
    { name: "variance", type: "number", defaultValue: "0.45", description: "How much column speeds differ from each other (0–1)." },
    { name: "parallax", type: "number", defaultValue: "0.6", description: "Pointer-follow tilt strength (0 disables it)." },
    { name: "pauseOnHover", type: "boolean", defaultValue: "false", description: "Pause the whole wall while the pointer is over it." },
    { name: "lift", type: "number", defaultValue: "64", description: "How far a hovered tile lifts toward the viewer in pixels." },
    { name: "fade", type: "number", defaultValue: "0.6", description: "Strength of the edge and depth dissolve (0–1)." },
    { name: "dim", type: "number", defaultValue: "0.55", description: "Resting opacity of unhovered tiles (0–1)." },
    { name: "grayscale", type: "boolean", defaultValue: "false", description: "Desaturate resting tiles; hover restores colour." },
    { name: "overlayColor", type: "string", defaultValue: "\"#060010\"", description: "Tint laid over resting tiles, cleared on hover." },
  ],
};
