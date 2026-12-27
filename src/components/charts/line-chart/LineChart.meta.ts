import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { LineChart } from "@/components/charts/line-chart";

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const series = [
  { name: "Desktop", data: [186, 240, 215, 305, 280, 360], color: "#38bdf8" },
  { name: "Mobile", data: [90, 130, 165, 190, 235, 290], color: "#a855f7" },
];

export default function LineChartDemo() {
  return <LineChart labels={labels} series={series} />;
}`;

export const lineChartMeta: ComponentMeta = {
  slug: "line-chart",
  title: "Line Chart",
  category: "charts",
  description:
    "Multi-series SVG line chart with smooth curves, dashed gridlines, and interactive crosshair readout.",
  installation: { command: "cyan ui line-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { LineChart } from "@/components/charts/line-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "boolean", name: "curved", label: "Smooth Curve", defaultValue: true },
      { type: "boolean", name: "showDots", label: "Show Dots", defaultValue: true },
      { type: "boolean", name: "showGrid", label: "Show Grid", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        values.curved === "false" ? "curved={false}" : "",
        values.showDots === "false" ? "showDots={false}" : "",
        values.showGrid === "false" ? "showGrid={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<LineChart labels={labels} series={series}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "labels", type: "string[]", description: "X-axis category labels." },
    { name: "series", type: "LineSeries[]", description: "Data series with name, numeric values, and color." },
    { name: "curved", type: "boolean", defaultValue: "true", description: "Uses smooth cubic bezier curves between points." },
    { name: "showDots", type: "boolean", defaultValue: "true", description: "Shows circular markers at each data point." },
    { name: "showGrid", type: "boolean", defaultValue: "true", description: "Shows horizontal dashed gridlines." },
  ],
};
