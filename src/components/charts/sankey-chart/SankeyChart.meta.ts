import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { SankeyChart } from "@/components/charts/sankey-chart";

const nodes = [
  { id: "organic", label: "Organic", column: 0, color: "#38bdf8" },
  { id: "social", label: "Social", column: 0, color: "#a855f7" },
  { id: "docs", label: "Docs", column: 1, color: "#22c55e" },
  { id: "pricing", label: "Pricing", column: 1, color: "#f59e0b" },
  { id: "signup", label: "Sign Up", column: 2, color: "#10b981" },
  { id: "bounce", label: "Exit", column: 2, color: "#64748b" },
];

const links = [
  { source: "organic", target: "docs", value: 420 },
  { source: "organic", target: "pricing", value: 260 },
  { source: "social", target: "docs", value: 180 },
  { source: "social", target: "pricing", value: 210 },
  { source: "docs", target: "signup", value: 440 },
  { source: "docs", target: "bounce", value: 160 },
  { source: "pricing", target: "signup", value: 350 },
  { source: "pricing", target: "bounce", value: 120 },
];

export default function SankeyChartDemo() {
  return <SankeyChart nodes={nodes} links={links} />;
}`;

export const sankeyChartMeta: ComponentMeta = {
  slug: "sankey-chart",
  title: "Sankey Chart",
  category: "charts",
  gridSpan: "2x2",
  description:
    "Interactive SVG Sankey flow diagram with smooth bezier ribbons, node path highlighting, and Counter readout.",
  installation: { command: "cyan ui sankey-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { SankeyChart } from "@/components/charts/sankey-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [],
    code: (_values, importCode) =>
      `${importCode}\n\n<SankeyChart nodes={nodes} links={links} />`,
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "nodes", type: "SankeyNode[]", description: "Flow nodes assigned to column 0, 1, or 2." },
    { name: "links", type: "SankeyLink[]", description: "Weighted links connecting source and target node IDs." },
    { name: "title", type: "string", defaultValue: '"User Flow"', description: "Card header title." },
  ],
};
