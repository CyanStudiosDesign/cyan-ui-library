"use client";

import { SankeyChart, type SankeyLink, type SankeyNode } from "./SankeyChart";

const sampleNodes: SankeyNode[] = [
  { id: "organic", label: "Organic", column: 0, color: "#38bdf8" },
  { id: "social", label: "Social", column: 0, color: "#a855f7" },
  { id: "docs", label: "Docs", column: 1, color: "#22c55e" },
  { id: "pricing", label: "Pricing", column: 1, color: "#f59e0b" },
  { id: "signup", label: "Sign Up", column: 2, color: "#10b981" },
  { id: "bounce", label: "Exit", column: 2, color: "#64748b" },
];

const sampleLinks: SankeyLink[] = [
  { source: "organic", target: "docs", value: 420 },
  { source: "organic", target: "pricing", value: 260 },
  { source: "social", target: "docs", value: 180 },
  { source: "social", target: "pricing", value: 210 },
  { source: "docs", target: "signup", value: 440 },
  { source: "docs", target: "bounce", value: 160 },
  { source: "pricing", target: "signup", value: 350 },
  { source: "pricing", target: "bounce", value: 120 },
];

export function Playground() {
  return <SankeyChart nodes={sampleNodes} links={sampleLinks} />;
}

export function DefaultPreview() {
  return <SankeyChart nodes={sampleNodes} links={sampleLinks} />;
}
