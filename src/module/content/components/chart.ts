import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<ChartContainer data={[
  { label: "Jan", sales: 4500 },
  { label: "Feb", sales: 5900 },
  { label: "Mar", sales: 7100 },
  { label: "Apr", sales: 6200 },
  { label: "May", sales: 8400 }
]}>
  <BarChart>
    <Bar dataKey="sales" color="fill-primary" />
    <ChartTooltip position="top" />
  </BarChart>
</ChartContainer>`;

const multiSeriesExampleCode = `<ChartContainer data={[
  { label: "Q1", desktop: 186, mobile: 80 },
  { label: "Q2", desktop: 305, mobile: 200 },
  { label: "Q3", desktop: 256, mobile: 120 },
  { label: "Q4", desktop: 420, mobile: 290 }
]}>
  <BarChart>
    <Bar dataKey="desktop" color="fill-primary" />
    <Bar dataKey="mobile" color="fill-info" />
    <ChartTooltip position="top" />
  </BarChart>
</ChartContainer>`;

const positionedTooltipExampleCode = `<ChartContainer data={[
  { label: "Mon", traffic: 1200 },
  { label: "Tue", traffic: 2100 },
  { label: "Wed", traffic: 1800 },
  { label: "Thu", traffic: 2400 },
  { label: "Fri", traffic: 3100 }
]}>
  <BarChart>
    <Bar dataKey="traffic" color="fill-success" />
    <ChartTooltip position="right" />
  </BarChart>
</ChartContainer>`;

export const chartDoc: ComponentDoc = {
  slug: "chart",
  title: "Chart",
  description:
    "A composable, native SVG-based chart engine built on compound configurations and automated key-parsing loops for zero-dependency data visualizations.",

  installation: {
    command: "cyan add chart",
    manual: [
      "Copy the chart component file into your components/ui directory.",
      "Ensure you have verified that your root theme configuration maps standard data colors (e.g., fill-primary, fill-info).",
    ],
  },

  usage: {
    importCode: `import { ChartContainer, BarChart, Bar, ChartTooltip } from "@/components/ui/chart";`,
    exampleCode: defaultExampleCode,
  },

  composition: {
  name: "ChartContainer",
  children: [
    {
      name: "BarChart",
      children: [
        { name: "ChartTooltip" },
        { name: "Bar" },
        { name: "Bar" },
      ],
    },
  ],
},

  examples: [
    {
      id: "single-series",
      title: "Single Series Performance",
      description: "An optimized single-variable metric layout equipped with automatic baseline mathematical sizing limits and horizontal grid segments.",
      previewKey: "chart-single",
      code: defaultExampleCode,
    },
    {
      id: "multi-series",
      title: "Multi-Series Comparison",
      description: "Demonstrates automated cluster group arrangement. The engine parses consecutive children instances to slice usable space without structural conflicts.",
      previewKey: "chart-multi",
      code: multiSeriesExampleCode,
    },
    {
      id: "positioned-tooltip",
      title: "Right-Aligned Tooltip Layer",
      description: "Alters overlay orientation vectors using explicit right-edge mapping rules, a protective positioning structure optimized for narrow display spaces.",
      previewKey: "chart-tooltip-right",
      code: positionedTooltipExampleCode,
    },
  ],

  props: [
    {
      name: "data",
      type: "DataPoint[]",
      description: "An array of structured objects containing data coordinates. Requires an explicit string 'label' property within every array entry.",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "300",
      description: "Sets the baseline outer container bounding constraints and establishes native relative vertical layout vectors.",
    },
    {
      name: "Bar.dataKey",
      type: "string",
      description: "Links the unique object attribute tracking tag key directly from the target data array points onto the rendering node layer.",
    },
    {
      name: "Bar.color",
      type: "string",
      defaultValue: '"fill-primary"',
      description: "A standard utility color token string directly mapped inside the inline SVG fill markup layer framework.",
    },
    {
      name: "ChartTooltip.position",
      type: '"top" | "bottom" | "left" | "right"',
      defaultValue: '"top"',
      description: "Alters the absolute rendering coordinate system placement and vector tracking arrow styles flanking active user hover targets.",
    },
    {
      name: "ChartTooltip.enabled",
      type: "boolean",
      defaultValue: "true",
      description: "Toggles the interactive portal layer tracking mechanism completely off when explicit structural indicators are absent.",
    },
  ],
};