import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { CurvedMarquee } from "@/components/text/curved-marquee";

export default function CurvedMarqueeDemo() {
  return (
    <CurvedMarquee
      text="Cyan ✦ UI"
      shape="wave"
      curviness={36}
      speed={90}
      draggable
      className="text-fg"
    />
  );
}`;

export const curvedMarqueeMeta: ComponentMeta = {
  slug: "curved-marquee",
  title: "Curved Marquee",
  category: "text",
  gridSpan: "1x2",
  description:
    "Flowing text along configurable SVG curves including waves, circles, arches, infinity loops, and crossed ribbons with drag and scroll momentum.",
  installation: {
    command: "cyan ui curved-marquee",
  },
  dependencies: {
    packages: ["clsx", "tailwind-merge"],
  },
  usage: {
    importCode: `import { CurvedMarquee } from "@/components/text/curved-marquee";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "text", name: "text", label: "Text", defaultValue: "React ✦ Bits" },
      {
        type: "select",
        name: "shape",
        label: "Shape",
        defaultValue: "wave",
        options: [
          ["wave", "Wave"],
          ["circle", "Circle"],
          ["infinity", "Infinity"],
          ["arch", "Arch"],
          ["line", "Line"],
        ],
      },
      { type: "range", name: "curviness", label: "Curviness", defaultValue: 90, min: 0, max: 180, step: 6 },
      { type: "range", name: "speed", label: "Speed", defaultValue: 90, min: 0, max: 240, step: 10 },
      {
        type: "select",
        name: "direction",
        label: "Direction",
        defaultValue: "forward",
        options: [
          ["forward", "Forward"],
          ["reverse", "Reverse"],
        ],
      },
      { type: "range", name: "tilt", label: "Tilt (deg)", defaultValue: 0, min: -30, max: 30, step: 2 },
      { type: "boolean", name: "cross", label: "Cross Band", defaultValue: false },
      { type: "boolean", name: "draggable", label: "Draggable", defaultValue: true },
      { type: "boolean", name: "outline", label: "Outline", defaultValue: false },
    ],
    code: (values, importCode) => {
      const props = [
        `text="${values.text || "React ✦ Bits"}"`,
        values.shape && values.shape !== "wave" ? `shape="${values.shape}"` : "",
        values.curviness && values.curviness !== "90" ? `curviness={${values.curviness}}` : "",
        values.speed && values.speed !== "90" ? `speed={${values.speed}}` : "",
        values.direction === "reverse" ? 'direction="reverse"' : "",
        values.tilt && values.tilt !== "0" ? `tilt={${values.tilt}}` : "",
        values.cross === "true" ? "cross" : "",
        values.draggable === "true" ? "draggable" : "",
        values.outline === "true" ? "outline" : "",
      ]
        .filter(Boolean)
        .join("\n  ");
      return `${importCode}\n\n<CurvedMarquee\n  ${props}\n  className="text-fg"\n/>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Default",
      demo: "DefaultPreview",
      code: defaultExampleCode,
    },
  ],
  props: [
    { name: "text", type: "string", defaultValue: '"React ✦ Bits"', description: "The phrase repeated along the curve." },
    { name: "shape", type: '"wave" | "circle" | "infinity" | "arch" | "line"', defaultValue: '"wave"', description: "Built-in curve the text flows along." },
    { name: "path", type: "string", defaultValue: "undefined", description: "Custom SVG path data in a 1200x520 viewBox. Overrides shape when provided." },
    { name: "speed", type: "number", defaultValue: "90", description: "Travel speed along the path, in units per second." },
    { name: "direction", type: '"forward" | "reverse"', defaultValue: '"forward"', description: "Direction the text scrolls around the curve." },
    { name: "separator", type: "string", defaultValue: '"✦"', description: "Glyph placed between each repetition." },
    { name: "curviness", type: "number", defaultValue: "90", description: "Amplitude of the wave, or the radius of closed shapes." },
    { name: "tilt", type: "number", defaultValue: "0", description: "Rotates the whole loop, in degrees." },
    { name: "cross", type: "boolean", defaultValue: "false", description: "Adds a second crossing band running in the opposite direction." },
    { name: "crossColor", type: "string", defaultValue: "undefined", description: "Color of the crossing band text." },
    { name: "crossAngle", type: "number", defaultValue: "16", description: "Angle between the two bands, in degrees." },
    { name: "draggable", type: "boolean", defaultValue: "false", description: "Drag the loop to scrub or throw with momentum." },
    { name: "scrollBoost", type: "number", defaultValue: "0", description: "How strongly page scrolling pushes the loop." },
    { name: "fontSize", type: "number", defaultValue: "46", description: "Font size of the looping text." },
    { name: "fontWeight", type: "number", defaultValue: "800", description: "Font weight of the looping text." },
    { name: "letterSpacing", type: "number", defaultValue: "2", description: "Extra tracking between letters." },
    { name: "uppercase", type: "boolean", defaultValue: "true", description: "Renders the phrase in uppercase." },
    { name: "outline", type: "boolean", defaultValue: "false", description: "Draws letters as outlines instead of solid fills." },
    { name: "outlineWidth", type: "number", defaultValue: "1.5", description: "Stroke width of outlined letters." },
    { name: "color", type: "string", defaultValue: "currentColor", description: "Fill color of the text." },
  ],
};
