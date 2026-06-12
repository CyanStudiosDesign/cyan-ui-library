"use client";

import React from "react";
import  Badge from "@/components/ui/badge/Badge";
// 1. Centralized Data for Color Variants
const variants = [
  { id: "neutral", label: "Neutral", variant: "neutral" },
  { id: "info", label: "New Feature", variant: "info" },
  { id: "success", label: "Active", variant: "success" },
  { id: "warning", label: "Pending", variant: "warning" },
  { id: "error", label: "Failed", variant: "error" },
] as const;

// Helper sub-renderer for standard variant lists to keep code clean and DRY
function StandardBadgeList() {
  return (
    <div className="flex flex-wrap gap-2">
      {variants.map((item) => (
        <Badge key={item.id} variant={item.variant}>
          {item.label}
        </Badge>
      ))}
    </div>
  );
}

// 2. Component Previews & Variants

export function BadgeDefaultPreview() {
  return <StandardBadgeList />;
}

export function BadgeVariantsPreview() {
  return <StandardBadgeList />;
}

export function BadgeSeveritiesPreview() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success" severity="solid">
        Active
      </Badge>
      <Badge variant="success" severity="subtle">
        Active
      </Badge>
      <Badge variant="success" severity="outline">
        Active
      </Badge>
    </div>
  );
}

export function BadgeIconsPreview() {
  return (
    <div className="flex flex-wrap gap-3">
      {/* Left Icon Layout */}
      <Badge
        variant="success"
        severity="subtle"
        icon={
          <svg
            className="size-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        }
      >
        Verified
      </Badge>

      {/* Right Icon Layout */}
      <Badge
        variant="info"
        severity="outline"
        iconPosition="right"
        icon={
          <svg
            className="size-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        }
      >
        Learn More
      </Badge>
    </div>
  );
}

export function BadgeCustomLoadingPreview() {
  return (
    <Badge
      variant="warning"
      size="md"
      className="bg-warning-subtle dark:bg-warning-subtle/30 text-warning-strong border border-warning/20 font-semibold shadow-sm"
      icon={
        <div className="size-3.5 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      }
    >
      In Review
    </Badge>
  );
}