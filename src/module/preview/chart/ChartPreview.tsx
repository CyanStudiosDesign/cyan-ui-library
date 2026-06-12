"use client";

import { 
  ChartContainer, 
  BarChart, 
  Bar, 
  ChartTooltip 
} from "@/components/ui/chart/Chart";

// --- Shared Dataset ---
const quarterlyData = [
  { label: "Q1", desktop: 186, mobile: 80 },
  { label: "Q2", desktop: 305, mobile: 200 },
  { label: "Q3", desktop: 256, mobile: 120 },
  { label: "Q4", desktop: 420, mobile: 290 }
];

// --- Variant 1: Default Bar Chart ---
export function ChartDefaultPreview() {
  return (
    <div className="w-full max-w-xl h-[300px]">
      <ChartContainer data={quarterlyData}>
        <BarChart>
          <Bar dataKey="desktop" color="fill-primary" />
          <Bar dataKey="mobile" color="fill-info" />
          <ChartTooltip position="top" />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

// --- Variant 2: Sidebar Container Layout ---
export function ChartSidebarPreview() {
  return (
    <div className="w-full max-w-xs border border-border bg-card text-card-foreground p-4 rounded-xl shadow-sm">
      <div className="mb-4">
        <h4 className="font-semibold text-sm leading-none tracking-tight">Performance Rows</h4>
        <p className="text-xs text-muted-foreground">Quarterly traffic split distribution.</p>
      </div>
      <div className="h-[200px]">
        <ChartContainer data={quarterlyData}>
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