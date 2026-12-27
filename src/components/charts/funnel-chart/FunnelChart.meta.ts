import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { FunnelChart } from "@/components/charts/funnel-chart";

const stages = [
  { label: "Visitors", value: 12400 },
  { label: "Signups", value: 5820 },
  { label: "Activated", value: 3140 },
  { label: "Paid", value: 1290 },
];

export default function FunnelChartDemo() {
  return <FunnelChart data={stages} />;
}`;

export const funnelChartMeta: ComponentMeta = {
  slug: "funnel-chart",
  title: "Funnel Chart",
  category: "charts",
  description:
    "Smooth SVG conversion funnel with cubic bezier stage transitions, hover scaling, and Counter readout.",
  installation: { command: "cyan ui funnel-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { FunnelChart } from "@/components/charts/funnel-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      { type: "color", name: "accentColor", label: "Accent Color", defaultValue: "#8b5cf6" },
      { type: "boolean", name: "showConversion", label: "Stage Labels", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        values.accentColor && values.accentColor !== "#8b5cf6" ? `accentColor="${values.accentColor}"` : "",
        values.showConversion === "false" ? "showConversion={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<FunnelChart data={stages}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
  ],
  props: [
    { name: "data", type: "FunnelStage[]", description: "Ordered funnel stages with label, numeric value, and optional color." },
    { name: "title", type: "string", defaultValue: '"Conversion Funnel"', description: "Card header title." },
    { name: "accentColor", type: "string", defaultValue: '"#8b5cf6"', description: "Base funnel fill color." },
    { name: "showConversion", type: "boolean", defaultValue: "true", description: "Displays stage labels along the bottom." },
  ],
};
