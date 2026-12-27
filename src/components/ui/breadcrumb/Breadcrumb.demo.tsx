"use client";

import {
  Breadcrumb,
  type BreadcrumbItemEntry,
  type BreadcrumbSeparatorType,
} from "./Breadcrumb";

export {
  BreadcrumbCompletePreview,
  BreadcrumbCollapsedPreview,
} from "@/registry/previews/breadcrumb/BreadcrumbsPreview";

const demoItems: BreadcrumbItemEntry[] = [
  { label: "Home", href: "#" },
  { label: "Workspace", href: "#" },
  { label: "Design System", href: "#" },
  { label: "Components", href: "#" },
  { label: "Breadcrumb" },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const separator = (values.separator || "chevron") as BreadcrumbSeparatorType;
  const maxItems = Number(values.maxItems ?? "2");

  return (
    <div className="flex w-full justify-center">
      <Breadcrumb
        items={demoItems}
        separator={separator}
        maxItems={Number.isFinite(maxItems) ? maxItems : 2}
      />
    </div>
  );
}
