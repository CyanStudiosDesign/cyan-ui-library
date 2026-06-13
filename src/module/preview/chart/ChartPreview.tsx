"use client";

import { 
  ChartContainer, 
  BarChart, 
  Bar, 
  ChartTooltip 
} from "@/components/ui/chart/Chart";

// Mock Data Arrays
const singleSeriesData = [
  { label: "Jan", sales: 4500 },
  { label: "Feb", sales: 5900 },
  { label: "Mar", sales: 7100 },
  { label: "Apr", sales: 6200 },
  { label: "May", sales: 8400 }
];

const multiSeriesData = [
  { label: "Q1", desktop: 186, mobile: 80 },
  { label: "Q2", desktop: 305, mobile: 200 },
  { label: "Q3", desktop: 256, mobile: 120 },
  { label: "Q4", desktop: 420, mobile: 290 }
];

const trafficData = [
  { label: "Mon", traffic: 1200 },
  { label: "Tue", traffic: 2100 },
  { label: "Wed", traffic: 1800 },
  { label: "Thu", traffic: 2400 },
  { label: "Fri", traffic: 3100 }
];

export function ChartSinglePreview() {
  return (
    <div className="w-full max-w-xl rounded-xl">
      <ChartContainer data={singleSeriesData}>
        <BarChart>
          <Bar dataKey="sales" color="fill-primary" />
          <ChartTooltip position="top" />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

export function ChartMultiPreview() {
  return (
    <div className="w-full max-w-xl rounded-xl">
      <ChartContainer data={multiSeriesData}>
        <BarChart>
          <Bar dataKey="desktop" color="fill-primary" />
          <Bar dataKey="mobile" color="fill-info" />
          <ChartTooltip position="top" />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

export function ChartTooltipRightPreview() {
  return (
    <div className="w-full max-w-xl rounded-xl">
      <ChartContainer data={trafficData}>
        <BarChart>
          <Bar dataKey="traffic" color="fill-success" />
          <ChartTooltip position="right" />
        </BarChart>
      </ChartContainer>
    </div>
  );
}