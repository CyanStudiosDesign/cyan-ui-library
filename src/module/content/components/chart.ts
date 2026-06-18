import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function ChartDemo() {
  return (
    <ChartContainer data={[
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
    </ChartContainer>
  );
}`;

export const chartDoc: ComponentDoc = {
  slug: "chart",
  title: "Chart",
  description:
    "A clean, lightweight data charting engine that builds native vector charts using simple tags. It automatically scales your numbers and updates interactive hover popups without needing heavy third-party packages.",

  installation: {
    command: "cyan add chart",
    manual: [
      "Copy the chart component file into your local components/ui directory.",
      "Verify that your tailwind configuration maps your preferred background data colors (like fill-primary or fill-info).",
    ],
  },

  usage: {
    importCode: `import { ChartContainer, BarChart, Bar, ChartTooltip } from "@/components/ui/chart";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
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
      id: "chart-single",
      title: "Single Stream Progress",
      description: "Tracks one metric across a timeline with automated proportional bar rendering.",
      previewKey: "chart-single",
      code: `import { ChartContainer, BarChart, Bar, ChartTooltip } from "@/components/ui/chart";

export default function ChartSingleDemo() {
  const singleSeriesData = [
    { label: "Jan", sales: 4500 },
    { label: "Feb", sales: 5900 },
    { label: "Mar", sales: 7100 },
    { label: "Apr", sales: 6200 },
    { label: "May", sales: 8400 }
  ];

  return (
    <div className="w-full max-w-xl rounded-xl mx-auto">
      <ChartContainer data={singleSeriesData}>
        <BarChart>
          <Bar dataKey="sales" color="fill-primary" />
          <ChartTooltip position="top" />
        </BarChart>
      </ChartContainer>
    </div>
  );
}`,
    },
    {
      id: "chart-multi",
      title: "Clustered Comparison (Multi-Bar)",
      description: "Renders side-by-side comparative datasets across shared visual grid lines without overlapping.",
      previewKey: "chart-multi",
      code: `import { ChartContainer, BarChart, Bar, ChartTooltip } from "@/components/ui/chart";

export default function ChartMultiDemo() {
  const multiSeriesData = [
    { label: "Q1", desktop: 186, mobile: 80 },
    { label: "Q2", desktop: 305, mobile: 200 },
    { label: "Q3", desktop: 256, mobile: 120 },
    { label: "Q4", desktop: 420, mobile: 290 }
  ];

  return (
    <div className="w-full max-w-xl rounded-xl mx-auto">
      <ChartContainer data={multiSeriesData}>
        <BarChart>
          <Bar dataKey="desktop" color="fill-primary" />
          <Bar dataKey="mobile" color="fill-info" />
          <ChartTooltip position="top" />
        </BarChart>
      </ChartContainer>
    </div>
  );
}`,
    },
    {
      id: "chart-tooltip-right",
      title: "Right Anchored Tooltip",
      description: "Demonstrates how to slide out descriptive information bubbles along custom screen boundaries.",
      previewKey: "chart-tooltip-right",
      code: `import { ChartContainer, BarChart, Bar, ChartTooltip } from "@/components/ui/chart";

export default function ChartTooltipRightDemo() {
  const trafficData = [
    { label: "Mon", traffic: 1200 },
    { label: "Tue", traffic: 2100 },
    { label: "Wed", traffic: 1800 },
    { label: "Thu", traffic: 2400 },
    { label: "Fri", traffic: 3100 }
  ];

  return (
    <div className="w-full max-w-xl rounded-xl mx-auto">
      <ChartContainer data={trafficData}>
        <BarChart>
          <Bar dataKey="traffic" color="fill-success" />
          <ChartTooltip position="right" />
        </BarChart>
      </ChartContainer>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "data",
      type: "DataPoint[]",
      description:
        "An array of objects containing your chart values. Every row inside this list must include a textual 'label' field.",
    },
    {
      name: "height",
      type: "number",
      defaultValue: "300",
      description:
        "Sets the pixel height bounds of the rendering box framework.",
    },
    {
      name: "Bar.dataKey",
      type: "string",
      description:
        "The strict object property name inside your data array row to read from and draw as vector blocks.",
    },
    {
      name: "Bar.color",
      type: "string",
      defaultValue: '"fill-primary"',
      description:
        "Tailwind CSS class string used to fill the bar container vectors with specific design theme colors.",
    },
    {
      name: "ChartTooltip.position",
      type: '"top" | "bottom" | "left" | "right"',
      defaultValue: '"top"',
      description:
        "Sets where the interactive information box pops up relative to the group item you are hovering over.",
    },
    {
      name: "ChartTooltip.enabled",
      type: "boolean",
      defaultValue: "true",
      description:
        "Turns the floating info tooltip on or off during cursor mouseover events.",
    },
  ],
};