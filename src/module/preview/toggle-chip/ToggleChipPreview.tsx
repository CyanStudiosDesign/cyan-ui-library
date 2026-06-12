"use client";

import ToggleChip from "@/components/ui/toggle/Toggle";
import * as React from "react";

export function ToggleChipDefaultPreview() {
  return (
    <div className="w-full max-w-md">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <ToggleChip
          ariaLabel="Filter Technology"
          label="Technology"
          defaultChecked
        />

        <ToggleChip ariaLabel="Filter Finance" label="Finance" />

        <ToggleChip ariaLabel="Filter Healthcare" label="Healthcare" disabled />

        <ToggleChip ariaLabel="Filter Education" label="Education" />
      </div>
    </div>
  );
}

export function ToggleChipControlledPreview() {
  const [selectedFilters, setSelectedFilters] = React.useState<string[]>([
    "tech",
  ]);

  const handleChipChange = (id: string, isChecked: boolean) => {
    setSelectedFilters((prev) =>
      isChecked ? [...prev, id] : prev.filter((item) => item !== id),
    );
  };

  return (
    <div className="w-full max-w-md">
      <div className="flex flex-col gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider">
          Active Categories
        </span>

        <div className="flex flex-wrap gap-2">
          <ToggleChip
            ariaLabel="Technology Filter"
            label="Tech"
            defaultChecked={selectedFilters.includes("tech")}
            onChange={(checked) => handleChipChange("tech", checked)}
          />

          <ToggleChip
            ariaLabel="Design Filter"
            label="Design"
            defaultChecked={selectedFilters.includes("design")}
            onChange={(checked) => handleChipChange("design", checked)}
          />

          <ToggleChip
            ariaLabel="Marketing Filter"
            label="Marketing"
            defaultChecked={selectedFilters.includes("marketing")}
            onChange={(checked) => handleChipChange("marketing", checked)}
          />
        </div>
      </div>
    </div>
  );
}

export function ToggleChipStatusPreview() {
  return (
    <div className="w-full max-w-md">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <ToggleChip ariaLabel="Status Active" label="Active" defaultChecked />

        <ToggleChip ariaLabel="Status Pending" label="Pending" />

        <ToggleChip ariaLabel="Status Archived" label="Archived" />

        <ToggleChip ariaLabel="Status Disabled" label="Disabled" disabled />
      </div>
    </div>
  );
}
