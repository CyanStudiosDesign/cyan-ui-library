"use client";

import * as React from "react";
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

const basicData = [
  { label: "Jan", sales: 4500 },
  { label: "Feb", sales: 5900 },
  { label: "Mar", sales: 7100 }
];

const layeredData = [
  { label: "Q1", desktop: 186, mobile: 80 },
  { label: "Q2", desktop: 305, mobile: 200 },
  { label: "Q3", desktop: 256, mobile: 120 }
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

const sampleData = [
  { label: "Mon", traffic: 1200 },
  { label: "Tue", traffic: 2100 },
  { label: "Wed", traffic: 1800 }
];

export function ChartSinglePreview() {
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
}

export function ChartMultiPreview() {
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
}

export function ChartTooltipRightPreview() {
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
}

// --- Add-on Section: Extra Combined Document Previews ---
export function ChartArrangementsPreview() {
  return (
    <div className="flex flex-col gap-10 w-full max-w-xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Single Stream Progress</span>
        <ChartContainer data={basicData}>
          <BarChart>
            <Bar dataKey="sales" color="fill-primary" />
            <ChartTooltip position="top" />
          </BarChart>
        </ChartContainer>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Clustered Comparison (Multi-Bar)</span>
        <ChartContainer data={layeredData}>
          <BarChart>
            <Bar dataKey="desktop" color="fill-primary" />
            <Bar dataKey="mobile" color="fill-info" />
            <ChartTooltip position="top" />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
}

export function ChartTooltipsPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Right Anchored Tip</span>
        <ChartContainer data={sampleData}>
          <BarChart>
            <Bar dataKey="traffic" color="fill-success" />
            <ChartTooltip position="right" />
          </BarChart>
        </ChartContainer>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Left Anchored Tip</span>
        <ChartContainer data={sampleData}>
          <BarChart>
            <Bar dataKey="traffic" color="fill-success" />
            <ChartTooltip position="left" />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
}