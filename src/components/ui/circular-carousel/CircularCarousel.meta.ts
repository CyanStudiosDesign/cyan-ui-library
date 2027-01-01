import type { ComponentMeta } from "@/registry/types";

const importCode = `import { CircularCarousel } from "@/components/ui/circular-carousel";`;
const exampleCode = `<div className="h-[460px] w-full">
  <CircularCarousel
    preset="cylinder"
    intro="rise"
    cardWidth={220}
    aspectRatio={1}
    gap={25}
    autoplay="drift"
    speed={14}
    captions
  />
</div>`;

export const circularCarouselMeta: ComponentMeta = {
  slug: "circular-carousel",
  title: "Circular Carousel",
  category: "layout",
  gridSpan: "2x2",
  isNew: true,
  description:
    "A 3D CSS-perspective carousel with Cylinder, Orbit, Wheel, and Panorama presets, curved tile geometry, momentum dragging, depth fade, and animated captions.",
  installation: { command: "cyan ui circular-carousel" },
  dependencies: { packages: [] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "preset",
        label: "Preset",
        defaultValue: "cylinder",
        options: [
          ["cylinder", "Cylinder"],
          ["orbit", "Orbit"],
          ["wheel", "Wheel"],
          ["panorama", "Panorama"],
        ],
      },
      {
        type: "select",
        name: "intro",
        label: "Intro",
        defaultValue: "rise",
        options: [
          ["rise", "Rise"],
          ["assemble", "Assemble"],
          ["spin", "Spin"],
          ["none", "None"],
        ],
      },
      {
        type: "range",
        name: "aspectRatio",
        label: "Aspect",
        defaultValue: 1,
        min: 0.6,
        max: 1.8,
        step: 0.1,
      },
      {
        type: "range",
        name: "cardWidth",
        label: "Width",
        defaultValue: 220,
        min: 140,
        max: 320,
        step: 10,
      },
      {
        type: "range",
        name: "gap",
        label: "Gap",
        defaultValue: 25,
        min: 0,
        max: 80,
        step: 5,
      },
      {
        type: "range",
        name: "curve",
        label: "Curve",
        defaultValue: 1,
        min: 0,
        max: 1,
        step: 0.1,
      },
      {
        type: "range",
        name: "tilt",
        label: "Tilt",
        defaultValue: -5,
        min: -30,
        max: 30,
        step: 1,
      },
      {
        type: "select",
        name: "autoplay",
        label: "Autoplay",
        defaultValue: "drift",
        options: [
          ["drift", "Drift"],
          ["step", "Step"],
          ["off", "Off"],
        ],
      },
      {
        type: "range",
        name: "speed",
        label: "Speed",
        defaultValue: 14,
        min: 2,
        max: 40,
        step: 2,
      },
      {
        type: "range",
        name: "interval",
        label: "Interval (s)",
        defaultValue: 3,
        min: 1,
        max: 8,
        step: 0.5,
      },
      {
        type: "select",
        name: "direction",
        label: "Direction",
        defaultValue: "left",
        options: [
          ["left", "Left"],
          ["right", "Right"],
        ],
      },
      {
        type: "boolean",
        name: "snap",
        label: "Snap",
        defaultValue: true,
      },
      {
        type: "boolean",
        name: "pauseOnHover",
        label: "Pause on Hover",
        defaultValue: true,
      },
      {
        type: "range",
        name: "depthFade",
        label: "Depth Fade",
        defaultValue: 0.55,
        min: 0,
        max: 1,
        step: 0.05,
      },
      {
        type: "boolean",
        name: "draggable",
        label: "Draggable",
        defaultValue: true,
      },
      {
        type: "select",
        name: "fadeColor",
        label: "Fade Color",
        defaultValue: "#000000",
        options: [
          ["#000000", "Black"],
          ["#09090b", "Zinc 950"],
          ["#ffffff", "White"],
        ],
      },
    ],
    code: (values, imports) => {
      const preset = values.preset ?? "cylinder";
      const intro = values.intro ?? "rise";
      const aspectRatio = Number(values.aspectRatio ?? 1);
      const cardWidth = Number(values.cardWidth ?? 220);
      const gap = Number(values.gap ?? 25);
      const curve = Number(values.curve ?? 1);
      const tilt = Number(values.tilt ?? -5);
      const autoplay = values.autoplay ?? "drift";
      const speed = Number(values.speed ?? 14);
      const interval = Number(values.interval ?? 3);
      const direction = values.direction ?? "left";
      const snap = values.snap !== "false";
      const pauseOnHover = values.pauseOnHover !== "false";
      const depthFade = Number(values.depthFade ?? 0.55);
      const draggable = values.draggable !== "false";
      const fadeColor = values.fadeColor ?? "#000000";

      return `${imports}

<div className="h-[460px] w-full">
  <CircularCarousel
    preset="${preset}"
    intro="${intro}"
    aspectRatio={${aspectRatio}}
    cardWidth={${cardWidth}}
    gap={${gap}}
    curve={${curve}}
    tilt={${tilt}}
    autoplay="${autoplay}"
    speed={${speed}}
    interval={${interval}}
    direction="${direction}"
    snap={${snap}}
    pauseOnHover={${pauseOnHover}}
    depthFade={${depthFade}}
    draggable={${draggable}}
    fadeColor="${fadeColor}"
  />
</div>`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: exampleCode },
  ],
  props: [
    {
      name: "preset",
      type: '"cylinder" | "orbit" | "wheel" | "panorama"',
      defaultValue: '"cylinder"',
      description: "3D ring geometry preset.",
    },
    {
      name: "intro",
      type: '"assemble" | "rise" | "spin" | "none"',
      defaultValue: '"rise"',
      description: "Entrance animation when images finish loading.",
    },
    {
      name: "cardWidth",
      type: "number",
      defaultValue: "220",
      description: "Card width in pixels.",
    },
    {
      name: "aspectRatio",
      type: "number",
      defaultValue: "1",
      description: "Card width-to-height ratio.",
    },
    {
      name: "gap",
      type: "number",
      defaultValue: "25",
      description: "Spacing between adjacent cards in pixels.",
    },
    {
      name: "curve",
      type: "number",
      defaultValue: "preset",
      description: "Surface curvature (0 = flat, 1 = curved cylinder).",
    },
    {
      name: "tilt",
      type: "number",
      defaultValue: "preset",
      description: "Camera tilt angle in degrees.",
    },
    {
      name: "autoplay",
      type: '"drift" | "step" | "off"',
      defaultValue: '"drift"',
      description: "Continuous drift, stepped interval, or manual control.",
    },
    {
      name: "speed",
      type: "number",
      defaultValue: "14",
      description: "Drift angular speed in degrees per second.",
    },
    {
      name: "interval",
      type: "number",
      defaultValue: "3",
      description: "Seconds between steps when autoplay is 'step'.",
    },
    {
      name: "direction",
      type: '"left" | "right"',
      defaultValue: '"left"',
      description: "Autoplay rotation direction.",
    },
    {
      name: "snap",
      type: "boolean",
      defaultValue: "true",
      description: "Snap to the nearest card after dragging.",
    },
    {
      name: "pauseOnHover",
      type: "boolean",
      defaultValue: "true",
      description: "Pause autoplay while hovered.",
    },
    {
      name: "depthFade",
      type: "number",
      defaultValue: "0.55",
      description: "Atmospheric fade applied to rear cards (0–1).",
    },
    {
      name: "draggable",
      type: "boolean",
      defaultValue: "true",
      description: "Enable pointer drag and horizontal wheel scrubbing.",
    },
    {
      name: "fadeColor",
      type: "string",
      defaultValue: '"#000000"',
      description: "Color used for depthFade shading.",
    },
  ],
};
