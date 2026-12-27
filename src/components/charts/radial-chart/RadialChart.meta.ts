import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { RadialChart } from "@/components/charts/radial-chart";

const data = [
  { label: "Move", value: 84, color: "#ef4444" },
  { label: "Exercise", value: 68, color: "#22c55e" },
  { label: "Stand", value: 92, color: "#38bdf8" },
];

export default function RadialChartDemo() {
  return <RadialChart data={data} />;
}`;

export const radialChartMeta: ComponentMeta = {
  slug: "radial-chart",
  title: "Radial Chart",
  category: "charts",
  description:
    "Concentric SVG radial ring chart with animated arc sweep, interactive ring highlighting, and center metric readout.",
  installation: { command: "cyan ui radial-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { RadialChart } from "@/components/charts/radial-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        defaultValue: "multi",
        options: [
          ["multi", "Multi Ring"],
          ["single", "Single Ring"],
        ],
      },
      { type: "boolean", name: "roundedCaps", label: "Rounded Caps", defaultValue: true },
      { type: "boolean", name: "showCenter", label: "Center Metric", defaultValue: true },
      { type: "boolean", name: "showLegend", label: "Show Legend", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        values.variant && values.variant !== "multi" ? `variant="${values.variant}"` : "",
        values.roundedCaps === "false" ? "roundedCaps={false}" : "",
        values.showCenter === "false" ? "showCenter={false}" : "",
        values.showLegend === "false" ? "showLegend={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<RadialChart data={data}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "data", type: "RadialChartItem[]", description: "Array of ring items with label, value, optional max, and color." },
    { name: "variant", type: '"multi" | "single"', defaultValue: '"multi"', description: "Switches between concentric multi-ring and single-ring display." },
    { name: "size", type: "number", defaultValue: "220", description: "Outer SVG dimensions in pixels." },
    { name: "strokeWidth", type: "number", defaultValue: "14", description: "Thickness of each radial ring." },
    { name: "roundedCaps", type: "boolean", defaultValue: "true", description: "Rounds the stroke caps of each ring." },
    { name: "showCenter", type: "boolean", defaultValue: "true", description: "Displays the center percentage and label." },
    { name: "showLegend", type: "boolean", defaultValue: "true", description: "Renders interactive legend pills below the chart." },
  ],
};
