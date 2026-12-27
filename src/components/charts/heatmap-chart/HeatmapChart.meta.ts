import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { HeatmapChart } from "@/components/charts/heatmap-chart";

const matrix = [
  [1, 4, 2, 0, 5, 8, 3, 6],
  [3, 7, 5, 2, 6, 9, 4, 2],
  [0, 2, 8, 6, 4, 3, 7, 5],
  [4, 6, 3, 9, 7, 5, 2, 8],
  [2, 5, 7, 4, 1, 6, 9, 4],
];

export default function HeatmapChartDemo() {
  return <HeatmapChart data={matrix} />;
}`;

export const heatmapChartMeta: ComponentMeta = {
  slug: "heatmap-chart",
  title: "Heatmap Chart",
  category: "charts",
  gridSpan: "1x2",
  description:
    "Full-year GitHub-style contribution heatmap with configurable intensity scale, rounded cells, and Counter hover readouts.",
  installation: { command: "cyan ui heatmap-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { HeatmapChart } from "@/components/charts/heatmap-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "color", name: "accentColor", label: "Accent Color", defaultValue: "#22c55e" },
      { type: "range", name: "cellRadius", label: "Cell Radius (px)", defaultValue: 4, min: 0, max: 12, step: 2 },
      { type: "boolean", name: "showLegend", label: "Show Legend", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        values.accentColor && values.accentColor !== "#22c55e" ? `accentColor="${values.accentColor}"` : "",
        values.cellRadius && values.cellRadius !== "4" ? `cellRadius={${values.cellRadius}}` : "",
        values.showLegend === "false" ? "showLegend={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<HeatmapChart data={matrix}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "data", type: "number[][]", description: "2D numeric matrix representing heatmap intensities." },
    { name: "rowLabels", type: "string[]", defaultValue: '["Mon","Tue","Wed","Thu","Fri"]', description: "Labels rendered along the left axis." },
    { name: "colLabels", type: "string[]", description: "Column labels shown in the hover readout." },
    { name: "accentColor", type: "string", defaultValue: '"#22c55e"', description: "Base color used for active heatmap cells." },
    { name: "cellRadius", type: "number", defaultValue: "4", description: "Border radius in pixels for each cell." },
    { name: "showLegend", type: "boolean", defaultValue: "true", description: "Shows the intensity legend below the grid." },
  ],
};
