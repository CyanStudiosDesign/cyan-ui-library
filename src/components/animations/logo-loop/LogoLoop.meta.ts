import type { ComponentMeta } from "@/registry/types";

const importCode = `import { LogoLoop } from "@/components/animations/logo-loop";`;
const exampleCode = `<LogoLoop
  speed={120}
  direction="left"
  layout="line"
  labels="inline"
  fadeOut
  logos={[
    { node: <Sparkles />, title: "Cyan UI" },
    { node: <Server />, title: "Harbour" },
    { node: <Code2 />, title: "Harbour SDK" },
    { node: <Cpu />, title: "Cyan CLI" },
  ]}
/>`;

export const logoLoopMeta: ComponentMeta = {
  slug: "logo-loop",
  title: "Logo Loop",
  category: "animate",
  isNew: true,
  description:
    "A physics-driven infinite logo marquee with line, wave, arc, and orbit layouts, pointer magnification, drag-to-scrub, and smooth edge fades.",
  installation: { command: "cyan ui logo-loop" },
  dependencies: { packages: [] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "layout",
        label: "Layout",
        defaultValue: "line",
        options: [
          ["line", "Line"],
          ["wave", "Wave"],
          ["arc", "Arc"],
          ["orbit", "Orbit"],
        ],
      },
      {
        type: "select",
        name: "direction",
        label: "Direction",
        defaultValue: "left",
        options: [
          ["left", "Left"],
          ["right", "Right"],
          ["up", "Up"],
          ["down", "Down"],
        ],
      },
      {
        type: "range",
        name: "speed",
        label: "Speed (px/s)",
        defaultValue: 100,
        min: 20,
        max: 240,
        step: 10,
      },
      {
        type: "range",
        name: "bend",
        label: "Bend",
        defaultValue: 0.5,
        min: -1,
        max: 1,
        step: 0.1,
      },
      {
        type: "range",
        name: "focus",
        label: "Center Focus",
        defaultValue: 0,
        min: 0,
        max: 1,
        step: 0.1,
      },
      {
        type: "range",
        name: "magnify",
        label: "Pointer Magnify",
        defaultValue: 0.3,
        min: 0,
        max: 1,
        step: 0.1,
      },
      {
        type: "select",
        name: "labels",
        label: "Labels",
        defaultValue: "inline",
        options: [
          ["inline", "Inline"],
          ["below", "Below"],
          ["hover", "Hover"],
          ["none", "None"],
        ],
      },
      {
        type: "boolean",
        name: "pauseOnHover",
        label: "Pause on Hover",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "fadeOut",
        label: "Edge Fade",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "draggable",
        label: "Draggable",
        defaultValue: true,
      },
    ],
    code: (values, imports) => {
      const layout = values.layout ?? "line";
      const direction = values.direction ?? "left";
      const speed = Number(values.speed ?? 100);
      const bend = Number(values.bend ?? 0.5);
      const focus = Number(values.focus ?? 0);
      const magnify = Number(values.magnify ?? 0.3);
      const labels = values.labels ?? "inline";
      const pauseOnHover = values.pauseOnHover !== "false";
      const fadeOut = values.fadeOut !== "false";
      const draggable = values.draggable !== "false";
      return `${imports}

<LogoLoop
  logos={logos}
  layout="${layout}"
  direction="${direction}"
  speed={${speed}}
  bend={${bend}}
  focus={${focus}}
  magnify={${magnify}}
  labels="${labels}"
  pauseOnHover={${pauseOnHover}}
  fadeOut={${fadeOut}}
  draggable={${draggable}}
/>`;
    },
  },
  examples: [{ id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode }],
  props: [
    { name: "logos", type: "LogoItem[]", defaultValue: "-", description: "Logos or nodes to loop seamlessly." },
    { name: "speed", type: "number", defaultValue: "120", description: "Scroll speed in pixels per second." },
    { name: "direction", type: "\"left\" | \"right\" | \"up\" | \"down\"", defaultValue: "\"left\"", description: "Scroll direction." },
    { name: "layout", type: "\"line\" | \"wave\" | \"arc\" | \"orbit\"", defaultValue: "\"line\"", description: "Geometric path of the logo track." },
    { name: "bend", type: "number", defaultValue: "0.5", description: "Curvature strength (-1 to 1) for wave, arc, and orbit." },
    { name: "focus", type: "number", defaultValue: "0", description: "Center lens magnification (0 to 1)." },
    { name: "magnify", type: "number", defaultValue: "0", description: "Pointer dock magnification (0 to 1)." },
    { name: "labels", type: "\"none\" | \"inline\" | \"below\" | \"hover\"", defaultValue: "\"none\"", description: "How item titles are displayed." },
    { name: "pauseOnHover", type: "boolean", defaultValue: "true", description: "Pause scrolling while hovered." },
    { name: "fadeOut", type: "boolean", defaultValue: "true", description: "Apply smooth mask fade on the edges." },
    { name: "draggable", type: "boolean", defaultValue: "true", description: "Allow pointer dragging with momentum fling." },
  ],
};
