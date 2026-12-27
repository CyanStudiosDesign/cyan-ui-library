import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { ScatterChart } from "@/components/charts/scatter-chart";

const series = [
  {
    name: "Pro Plan",
    color: "#38bdf8",
    points: [
      { x: 18, y: 42 },
      { x: 34, y: 61 },
      { x: 48, y: 58 },
      { x: 66, y: 79 },
      { x: 82, y: 91 },
    ],
  },
  {
    name: "Free Tier",
    color: "#a855f7",
    points: [
      { x: 12, y: 24 },
      { x: 26, y: 38 },
      { x: 42, y: 35 },
      { x: 54, y: 52 },
      { x: 71, y: 64 },
    ],
  },
];

export default function ScatterChartDemo() {
  return <ScatterChart series={series} />;
}`;

export const scatterChartMeta: ComponentMeta = {
  slug: "scatter-chart",
  title: "Scatter Chart",
  category: "charts",
  description:
    "Multi-series SVG scatter plot with enlarged hover targets, spring dot scaling, and Counter X/Y readout.",
  installation: { command: "cyan ui scatter-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { ScatterChart } from "@/components/charts/scatter-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "boolean", name: "showGrid", label: "Show Grid", defaultValue: true },
      { type: "range", name: "dotSize", label: "Dot Size (px)", defaultValue: 5, min: 3, max: 10, step: 1 },
    ],
    code: (values, importCode) => {
      const props = [
        values.showGrid === "false" ? "showGrid={false}" : "",
        values.dotSize && values.dotSize !== "5" ? `dotSize={${values.dotSize}}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<ScatterChart series={series}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "series", type: "ScatterSeries[]", description: "Array of series with name, color, and {x, y} points." },
    { name: "title", type: "string", defaultValue: '"Engagement vs. Retention"', description: "Card header title." },
    { name: "showGrid", type: "boolean", defaultValue: "true", description: "Shows horizontal and vertical dashed gridlines." },
    { name: "dotSize", type: "number", defaultValue: "5", description: "Base radius of each scatter point." },
  ],
};
