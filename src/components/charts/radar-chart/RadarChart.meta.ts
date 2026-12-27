import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { RadarChart } from "@/components/charts/radar-chart";

const axes = ["Speed", "Motion", "Sound", "Optics", "DX", "A11y"];
const series = [
  { name: "Cyan UI", values: [92, 95, 90, 94, 88, 91], color: "#38bdf8" },
  { name: "Baseline", values: [68, 54, 40, 50, 72, 76], color: "#a855f7" },
];

export default function RadarChartDemo() {
  return <RadarChart axes={axes} series={series} />;
}`;

export const radarChartMeta: ComponentMeta = {
  slug: "radar-chart",
  title: "Radar Chart",
  category: "charts",
  description:
    "Multi-axis spider/radar polygon chart with concentric web rings, multi-series overlays, and interactive vertex hover.",
  installation: { command: "cyan ui radar-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { RadarChart } from "@/components/charts/radar-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "boolean", name: "showDots", label: "Show Vertices", defaultValue: true },
      { type: "range", name: "gridRings", label: "Grid Rings", defaultValue: 4, min: 2, max: 6, step: 1 },
      { type: "range", name: "fillOpacity", label: "Fill Opacity", defaultValue: 0.25, min: 0.05, max: 0.6, step: 0.05 },
    ],
    code: (values, importCode) => {
      const props = [
        values.showDots === "false" ? "showDots={false}" : "",
        values.gridRings && values.gridRings !== "4" ? `gridRings={${values.gridRings}}` : "",
        values.fillOpacity && values.fillOpacity !== "0.25" ? `fillOpacity={${values.fillOpacity}}` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<RadarChart axes={axes} series={series}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "axes", type: "string[]", description: "Labels for each radial spoke." },
    { name: "series", type: "RadarSeries[]", description: "Data series with name, values array, and optional color." },
    { name: "max", type: "number", defaultValue: "100", description: "Maximum axis scale value." },
    { name: "gridRings", type: "number", defaultValue: "4", description: "Number of concentric web polygons." },
    { name: "showDots", type: "boolean", defaultValue: "true", description: "Renders interactive vertex dots." },
    { name: "fillOpacity", type: "number", defaultValue: "0.25", description: "Opacity of the series polygon fill." },
  ],
};
