import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `import { IosBarChart } from "@/components/charts/ios-bar-chart";

const data = [
  { label: "M", value: 45, secondary: 32 },
  { label: "T", value: 72, secondary: 54 },
  { label: "W", value: 58, secondary: 49 },
  { label: "T", value: 94, secondary: 76 },
  { label: "F", value: 64, secondary: 58 },
  { label: "S", value: 82, secondary: 62 },
  { label: "S", value: 50, secondary: 40 },
];

export default function IosBarChartDemo() {
  return <IosBarChart data={data} />;
}`;

const groupedExampleCode = `import { IosBarChart } from "@/components/charts/ios-bar-chart";

export default function GroupedBarChartDemo() {
  return <IosBarChart data={data} variant="grouped" />;
}`;

export const iosBarChartMeta: ComponentMeta = {
  slug: "ios-bar-chart",
  title: "Bar Chart",
  category: "charts",
  description:
    "Rounded pill bar chart supporting single or grouped series, vertical or horizontal orientation, average line, and Counter readout.",
  installation: { command: "cyan ui ios-bar-chart" },
  dependencies: { packages: ["clsx", "tailwind-merge"] },
  usage: {
    importCode: `import { IosBarChart } from "@/components/charts/ios-bar-chart";`,
    exampleCode: defaultExampleCode,
  },
  playground: {
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        defaultValue: "single",
        options: [
          ["single", "Single"],
          ["grouped", "Grouped"],
        ],
      },
      {
        type: "select",
        name: "orientation",
        label: "Orientation",
        defaultValue: "vertical",
        options: [
          ["vertical", "Vertical"],
          ["horizontal", "Horizontal"],
        ],
      },
      { type: "color", name: "accentColor", label: "Accent Color", defaultValue: "#0ea5e9" },
      { type: "range", name: "barRadius", label: "Bar Radius (px)", defaultValue: 24, min: 0, max: 24, step: 2 },
      { type: "boolean", name: "showAverage", label: "Average Line", defaultValue: true },
    ],
    code: (values, importCode) => {
      const props = [
        values.variant && values.variant !== "single" ? `variant="${values.variant}"` : "",
        values.orientation && values.orientation !== "vertical" ? `orientation="${values.orientation}"` : "",
        values.accentColor && values.accentColor !== "#0ea5e9" ? `accentColor="${values.accentColor}"` : "",
        values.barRadius && values.barRadius !== "24" ? `barRadius={${values.barRadius}}` : "",
        values.showAverage === "false" ? "showAverage={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<IosBarChart data={data}${props ? ` ${props}` : ""} />`;
    },
  },
  examples: [
    { id: "default", title: "Default", demo: "DefaultPreview", code: defaultExampleCode },
    { id: "grouped", title: "Grouped", demo: "GroupedPreview", code: groupedExampleCode },
  ],
  props: [
    { name: "data", type: "IosBarChartItem[]", description: "Array of bars with label, value, and optional secondary value." },
    { name: "variant", type: '"single" | "grouped"', defaultValue: '"single"', description: "Renders single bars or side-by-side grouped bars." },
    { name: "orientation", type: '"vertical" | "horizontal"', defaultValue: '"vertical"', description: "Switches between vertical columns and horizontal bars." },
    { name: "unit", type: "string", defaultValue: '"m"', description: "Unit suffix shown next to the readout value." },
    { name: "accentColor", type: "string", defaultValue: '"#0ea5e9"', description: "Primary bar fill color." },
    { name: "secondaryColor", type: "string", defaultValue: '"#a855f7"', description: "Secondary bar fill color in grouped mode." },
    { name: "barRadius", type: "number", defaultValue: "24", description: "Corner radius of bars in pixels." },
    { name: "showAverage", type: "boolean", defaultValue: "true", description: "Displays the dashed average reference line." },
  ],
};
