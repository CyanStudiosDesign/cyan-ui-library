"use client";

import * as React from "react";
import {
  Breadcrumb,
  type BreadcrumbItemEntry,
} from "@/components/ui/breadcrumb";

const longPathItems: BreadcrumbItemEntry[] = [
  { label: "Home", href: "#" },
  { label: "Workspace", href: "#" },
  { label: "Design System", href: "#" },
  { label: "Components", href: "#" },
  { label: "Breadcrumb" },
];

export function BreadcrumbCompletePreview() {
  return (
    <div className="w-full max-w-xl mx-auto flex justify-center">
      <Breadcrumb items={longPathItems} maxItems={2} separator="chevron" />
    </div>
  );
}

export function BreadcrumbCollapsedPreview() {
  return (
    <div className="w-full max-w-xl mx-auto flex justify-center">
      <Breadcrumb items={longPathItems} maxItems={2} separator="slash" />
    </div>
  );
}

export function BreadcrumbAsChildPreview() {
  return (
    <div className="w-full max-w-xl mx-auto flex justify-center">
      <Breadcrumb
        items={[
          { label: "Home", href: "#" },
          { label: "Docs", href: "#" },
          { label: "Components", href: "#" },
          { label: "Breadcrumb" },
        ]}
        maxItems={4}
        separator="chevron"
      />
    </div>
  );
}
