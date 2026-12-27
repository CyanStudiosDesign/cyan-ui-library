import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { RevenueChart } from "@/components/charts/revenue-chart";

const data = [
  { label: "01", value: 2840 },
  { label: "02", value: 3620 },
  { label: "03", value: 5190 },
  { label: "04", value: 4410 },
  { label: "05", value: 4890 },
  { label: "06", value: 4920 },
  { label: "07", value: 3810 },
  { label: "08", value: 2454 },
];

export default function RevenueChartDemo() {
  return <RevenueChart data={data} />;
}`;

export const revenueChartMeta: ComponentMeta = {
  slug: "revenue-chart",
  title: "Revenue Chart",
  category: "charts",
  description:
    "Hyper-style revenue KPI card with equalizer, glowing pill, and segmented bar variants plus Counter readout.",
  installation: { command: "cyan ui revenue-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { RevenueChart } from "@/components/charts/revenue-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        defaultValue: "equalizer",
        options: [
          ["equalizer", "Equalizer"],
          ["pill", "Glowing Pill"],
          ["segmented", "Segmented"],
          ["stacked", "Stacked Pills"],
        ],
      },
      { type: "color", name: "accentColor", label: "Accent Color", defaultValue: "#22c55e" },
    ],
    code: (values, importCode) => {
      const props = [
        values.variant && values.variant !== "equalizer" ? `variant="${values.variant}"` : "",
        values.accentColor && values.accentColor !== "#22c55e" ? `accentColor="${values.accentColor}"` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<RevenueChart data={data}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
    {
      id: "stacked",
      title: "Stacked Pills",
      demo: "StackedPreview",
      code: `import { RevenueChart } from "@/components/charts/revenue-chart";\n\nexport default function StackedRevenueDemo() {\n  return <RevenueChart data={data} variant="stacked" />;\n}`,
    },
  ],
  props: [
    { name: "data", type: "RevenuePoint[]", description: "Revenue buckets with label and numeric value." },
    { name: "variant", type: '"equalizer" | "pill" | "segmented" | "stacked"', defaultValue: '"equalizer"', description: "Visual bar style." },
    { name: "title", type: "string", defaultValue: '"Income"', description: "Header metric title." },
    { name: "delta", type: "string", defaultValue: '"↑2.5%"', description: "Growth delta indicator." },
    { name: "accentColor", type: "string", defaultValue: '"#22c55e"', description: "Glow and fill accent color." },
  ],
};
