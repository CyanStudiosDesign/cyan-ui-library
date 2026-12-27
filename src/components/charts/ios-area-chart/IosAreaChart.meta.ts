import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { IosAreaChart } from "@/components/charts/ios-area-chart";

const data = [
  { label: "9AM", value: 142.4 },
  { label: "10AM", value: 145.1 },
  { label: "11AM", value: 143.8 },
  { label: "12PM", value: 148.6 },
  { label: "1PM", value: 147.9 },
  { label: "2PM", value: 151.3 },
  { label: "3PM", value: 154.8 },
];

export default function IosAreaChartDemo() {
  return <IosAreaChart data={data} />;
}`;

export const iosAreaChartMeta: ComponentMeta = {
  slug: "ios-area-chart",
  title: "Area Chart",
  category: "charts",
  description:
    "Smooth spline area chart with vertical gradient fill, interactive scrubbing crosshair, and Counter value readout.",
  installation: { command: "cyan ui ios-area-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { IosAreaChart } from "@/components/charts/ios-area-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "color", name: "accentColor", label: "Accent Color", defaultValue: "#22c55e" },
      { type: "boolean", name: "curved", label: "Smooth Spline", defaultValue: true },
      { type: "boolean", name: "showDots", label: "Show Dots", defaultValue: false },
    ],
    code: (values, importCode) => {
      const props = [
        values.accentColor && values.accentColor !== "#22c55e" ? `accentColor="${values.accentColor}"` : "",
        values.curved === "false" ? "curved={false}" : "",
        values.showDots === "true" ? "showDots" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<IosAreaChart data={data}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "data", type: "IosAreaChartPoint[]", description: "Array of time-series points with label and value." },
    { name: "accentColor", type: "string", defaultValue: '"#22c55e"', description: "Stroke and gradient fill accent color." },
    { name: "curved", type: "boolean", defaultValue: "true", description: "Renders smooth bezier splines between points." },
    { name: "showDots", type: "boolean", defaultValue: "false", description: "Displays static point markers along the curve." },
    { name: "height", type: "number", defaultValue: "180", description: "Chart height in pixels." },
  ],
};
