import type { ComponentMeta } from "@/registry/types";

export const chartMeta: ComponentMeta = {
  "slug": "chart",
  "title": "Chart",
  "category": "display",
  "description": "A clean, lightweight data charting engine that builds native vector charts using simple tags. It automatically scales your numbers and updates interactive hover popups without needing heavy third-party packages.",
  "installation": {
    "command": "cyan add chart",
    "manual": [
      "Copy the chart component file into your local components/ui directory.",
      "Verify that your tailwind configuration maps your preferred background data colors (like fill-primary or fill-info)."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { ChartContainer, BarChart, Bar, ChartTooltip } from \"@/components/ui/chart\";",
    "exampleCode": "export default function ChartDemo() {\n  return (\n    <ChartContainer data={[\n      { label: \"Jan\", sales: 4500 },\n      { label: \"Feb\", sales: 5900 },\n      { label: \"Mar\", sales: 7100 },\n      { label: \"Apr\", sales: 6200 },\n      { label: \"May\", sales: 8400 }\n    ]}>\n      <BarChart>\n        <Bar dataKey=\"sales\" color=\"fill-primary\" />\n        <ChartTooltip position=\"top\" />\n      </BarChart>\n    </ChartContainer>\n  );\n}"
  },
  "composition": {
    "name": "ChartContainer",
    "children": [
      {
        "name": "BarChart",
        "children": [
          {
            "name": "ChartTooltip"
          },
          {
            "name": "Bar"
          },
          {
            "name": "Bar"
          }
        ]
      }
    ]
  },
  "examples": [
    {
      "id": "chart-single",
      "title": "Single Stream Progress",
      "description": "Tracks one metric across a timeline with automated proportional bar rendering.",
      "demo": "ChartSinglePreview",
      "code": "import { ChartContainer, BarChart, Bar, ChartTooltip } from \"@/components/ui/chart\";\n\nexport default function ChartSingleDemo() {\n  const singleSeriesData = [\n    { label: \"Jan\", sales: 4500 },\n    { label: \"Feb\", sales: 5900 },\n    { label: \"Mar\", sales: 7100 },\n    { label: \"Apr\", sales: 6200 },\n    { label: \"May\", sales: 8400 }\n  ];\n\n  return (\n    <div className=\"w-full max-w-xl rounded-xl mx-auto\">\n      <ChartContainer data={singleSeriesData}>\n        <BarChart>\n          <Bar dataKey=\"sales\" color=\"fill-primary\" />\n          <ChartTooltip position=\"top\" />\n        </BarChart>\n      </ChartContainer>\n    </div>\n  );\n}"
    },
    {
      "id": "chart-multi",
      "title": "Clustered Comparison (Multi-Bar)",
      "description": "Renders side-by-side comparative datasets across shared visual grid lines without overlapping.",
      "demo": "ChartMultiPreview",
      "code": "import { ChartContainer, BarChart, Bar, ChartTooltip } from \"@/components/ui/chart\";\n\nexport default function ChartMultiDemo() {\n  const multiSeriesData = [\n    { label: \"Q1\", desktop: 186, mobile: 80 },\n    { label: \"Q2\", desktop: 305, mobile: 200 },\n    { label: \"Q3\", desktop: 256, mobile: 120 },\n    { label: \"Q4\", desktop: 420, mobile: 290 }\n  ];\n\n  return (\n    <div className=\"w-full max-w-xl rounded-xl mx-auto\">\n      <ChartContainer data={multiSeriesData}>\n        <BarChart>\n          <Bar dataKey=\"desktop\" color=\"fill-primary\" />\n          <Bar dataKey=\"mobile\" color=\"fill-info\" />\n          <ChartTooltip position=\"top\" />\n        </BarChart>\n      </ChartContainer>\n    </div>\n  );\n}"
    },
    {
      "id": "chart-tooltip-right",
      "title": "Right Anchored Tooltip",
      "description": "Demonstrates how to slide out descriptive information bubbles along custom screen boundaries.",
      "demo": "ChartTooltipRightPreview",
      "code": "import { ChartContainer, BarChart, Bar, ChartTooltip } from \"@/components/ui/chart\";\n\nexport default function ChartTooltipRightDemo() {\n  const trafficData = [\n    { label: \"Mon\", traffic: 1200 },\n    { label: \"Tue\", traffic: 2100 },\n    { label: \"Wed\", traffic: 1800 },\n    { label: \"Thu\", traffic: 2400 },\n    { label: \"Fri\", traffic: 3100 }\n  ];\n\n  return (\n    <div className=\"w-full max-w-xl rounded-xl mx-auto\">\n      <ChartContainer data={trafficData}>\n        <BarChart>\n          <Bar dataKey=\"traffic\" color=\"fill-success\" />\n          <ChartTooltip position=\"right\" />\n        </BarChart>\n      </ChartContainer>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "data",
      "type": "DataPoint[]",
      "description": "An array of objects containing your chart values. Every row inside this list must include a textual 'label' field."
    },
    {
      "name": "height",
      "type": "number",
      "defaultValue": "300",
      "description": "Sets the pixel height bounds of the rendering box framework."
    },
    {
      "name": "Bar.dataKey",
      "type": "string",
      "description": "The strict object property name inside your data array row to read from and draw as vector blocks."
    },
    {
      "name": "Bar.color",
      "type": "string",
      "defaultValue": "\"fill-primary\"",
      "description": "Tailwind CSS class string used to fill the bar container vectors with specific design theme colors."
    },
    {
      "name": "ChartTooltip.position",
      "type": "\"top\" | \"bottom\" | \"left\" | \"right\"",
      "defaultValue": "\"top\"",
      "description": "Sets where the interactive information box pops up relative to the group item you are hovering over."
    },
    {
      "name": "ChartTooltip.enabled",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Turns the floating info tooltip on or off during cursor mouseover events."
    }
  ]
};
