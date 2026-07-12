"use client";

import React from "react";
import {
  Archive,
  Check,
  ClipboardList,
  Circle,
  Minus,
  Pause,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import Badge from "@/components/ui/badge/Badge";

const variants = [
  { id: "neutral", label: "Gray Info", variant: "neutral" },
  { id: "info", label: "Announcement", variant: "info" },
  { id: "success", label: "Completed", variant: "success" },
  { id: "warning", label: "Action Needed", variant: "warning" },
  { id: "error", label: "System Error", variant: "error" },
] as const;

export function BadgeDefaultPreview() {
  return (
    <div className="flex max-w-xl flex-wrap justify-center gap-3">
      <Badge variant="info" icon={<Circle className="size-3" />}>
        In progress
      </Badge>
      <Badge variant="info" severity="outline" icon={<Plus className="size-3" />}>
        To-do
      </Badge>
      <Badge variant="warning" icon={<ClipboardList className="size-3" />}>
        In Review
      </Badge>
      <Badge variant="info" severity="outline" icon={<ClipboardList className="size-3" />}>
        Design Review
      </Badge>
      <Badge variant="error" severity="outline" icon={<RotateCcw className="size-3" />}>
        Rework
      </Badge>
      <Badge variant="success" icon={<Check className="size-3" />}>
        Done
      </Badge>
      <Badge variant="error" icon={<Minus className="size-3" />}>
        Not Started
      </Badge>
      <Badge variant="error" severity="outline" icon={<X className="size-3" />}>
        Blocked
      </Badge>
      <Badge variant="info" severity="outline" icon={<Pause className="size-3" />}>
        On Hold
      </Badge>
      <Badge variant="neutral" severity="solid" icon={<Archive className="size-3" />}>
        Archived
      </Badge>
    </div>
  );
}

export function BadgeColorsStylesPreview() {
  return (
    <div className="flex flex-col gap-6 items-center w-full">
      {/* Category 1: Context Meanings (Default Subtle) */}
      <div className="flex flex-col gap-2 items-center">
        <span className="text-xs font-semibold text-fg-muted">Context Types</span>
        <div className="flex flex-wrap gap-2 justify-center">
          {variants.map((item) => (
            <Badge key={item.id} variant={item.variant}>
              {item.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Category 2: Styling Fills (Using Success Color as Example) */}
      <div className="flex flex-col gap-2 items-center">
        <span className="text-xs font-semibold text-fg-muted">Style Choices</span>
        <div className="flex flex-wrap gap-2 justify-center">
          <Badge variant="success" severity="solid">High Impact (Solid)</Badge>
          <Badge variant="success" severity="subtle">Standard (Subtle)</Badge>
          <Badge variant="success" severity="outline">Minimalist (Outline)</Badge>
        </div>
      </div>
    </div>
  );
}

export function BadgeSizesStatesPreview() {
  return (
    <div className="flex flex-col gap-6 items-center w-full">
      {/* Category 1: Scaling Sizes */}
      <div className="flex flex-col gap-2 items-center">
        <span className="text-xs font-semibold text-fg-muted">Available Sizes</span>
        <div className="flex items-center flex-wrap gap-2 justify-center">
          <Badge size="sm" variant="info">Small (sm)</Badge>
          <Badge size="md" variant="info">Medium (md)</Badge>
          <Badge size="lg" variant="info">Large (lg)</Badge>
          <Badge size="xl" variant="info">Extra Large (xl)</Badge>
        </div>
      </div>

      {/* Category 2: Turned Off / Deactivated */}
      <div className="flex flex-col gap-2 items-center">
        <span className="text-xs font-semibold text-fg-muted">Deactivated Label</span>
        <div>
          <Badge disabled variant="success">Unavailable Tab</Badge>
        </div>
      </div>
    </div>
  );
}

export function BadgeIconsLoadersPreview() {
  return (
    <div className="flex flex-col gap-6 items-center w-full">
      {/* Category 1: Left and Right Placements */}
      <div className="flex flex-col gap-2 items-center">
        <span className="text-xs font-semibold text-fg-muted">Icon Side Placement</span>
        <div className="flex flex-wrap gap-3 justify-center">
          <Badge 
            variant="success" 
            severity="subtle"
            icon={
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            }
          >
            Verified Profile
          </Badge>

          <Badge 
            variant="info" 
            severity="outline"
            iconPosition="right"
            icon={
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            }
          >
            View More
          </Badge>
        </div>
      </div>

      {/* Category 2: Interactive Loading Spinners */}
      <div className="flex flex-col gap-2 items-center">
        <span className="text-xs font-semibold text-fg-muted">Processing Animation</span>
        <div>
          <Badge
            variant="warning"
            size="md"
            className="bg-warning-subtle text-warning-strong border border-warning/20 font-semibold"
            icon={
              <div className="size-3.5 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
            }
          >
            Syncing Records...
          </Badge>
        </div>
      </div>
    </div>
  );
}

// Retained explicit fallbacks for backwards layout consistency
export function BadgeVariantsPreview() { return <BadgeDefaultPreview />; }
export function BadgeSeveritiesPreview() {
  return (
    <div className="flex flex-wrap gap-2 justify-center w-full">
      <Badge variant="success" severity="solid">Active</Badge>
      <Badge variant="success" severity="subtle">Active</Badge>
      <Badge variant="success" severity="outline">Active</Badge>
    </div>
  );
}
export function BadgeIconsPreview() {
  return (
    <div className="flex flex-wrap gap-3 justify-center w-full">
      <Badge
        variant="success"
        severity="subtle"
        icon={<svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>}
      >
        Verified
      </Badge>
      <Badge
        variant="info"
        severity="outline"
        iconPosition="right"
        icon={<svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>}
      >
        Learn More
      </Badge>
    </div>
  );
}
export function BadgeCustomLoadingPreview() {
  return (
    <div className="flex w-full justify-center">
      <Badge
        variant="warning"
        size="md"
        className="bg-warning-subtle dark:bg-warning-subtle/30 text-warning-strong border border-warning/20 font-semibold shadow-sm"
        icon={<div className="size-3.5 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />}
      >
        In Review
      </Badge>
    </div>
  );
}
export function BadgeSizesPreview() {
  return (
    <div className="flex flex-wrap gap-2 items-center justify-center w-full">
      <Badge variant="neutral" size="sm">Small (sm)</Badge>
      <Badge variant="neutral" size="md">Medium (md)</Badge>
      <Badge variant="neutral" size="lg">Large (lg)</Badge>
    </div>
  );
}
