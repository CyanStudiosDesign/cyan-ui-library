"use client";

import ToggleChip from "@/components/ui/toggle/Toggle";
import * as React from "react";
// Importing standard, clean icons from lucide-react
import {
  Cpu,
  Briefcase,
  HeartPulse,
  GraduationCap,
  Palette,
  Megaphone,
  CheckCircle2,
  Clock,
  Archive,
  Ban,
} from "lucide-react";

export function ToggleChipDefaultPreview() {
  return (
    <div className="max-w-lg">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <ToggleChip
          ariaLabel="Filter Technology"
          label="Technology"
          icon={<Cpu className="w-4 h-4" />}
          defaultChecked
        />

        <ToggleChip
          ariaLabel="Filter Finance"
          label="Finance"
          icon={<Briefcase className="w-4 h-4" />}
        />

        <ToggleChip
          ariaLabel="Filter Healthcare"
          label="Healthcare"
          icon={<HeartPulse className="w-4 h-4" />}
          disabled
        />

        <ToggleChip
          ariaLabel="Filter Education"
          label="Education"
          icon={<GraduationCap className="w-4 h-4" />}
        />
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
    <div className="max-w-md">
      <div className="flex flex-col justify gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs text-center font-semibold text-fg-muted uppercase tracking-wider">
          Active Categories
        </span>

        <div className="flex flex-wrap gap-2">
          <ToggleChip
            ariaLabel="Technology Filter"
            icon={<Cpu className="w-4 h-4" />}
            defaultChecked={selectedFilters.includes("tech")}
            onChange={(checked) => handleChipChange("tech", checked)}
          />

          <ToggleChip
            ariaLabel="Design Filter"
            icon={<Palette className="w-4 h-4" />}
            defaultChecked={selectedFilters.includes("design")}
            onChange={(checked) => handleChipChange("design", checked)}
          />

          <ToggleChip
            ariaLabel="Marketing Filter"
            icon={<Megaphone className="w-4 h-4" />}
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
    <div className="max-w-md">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <ToggleChip
          ariaLabel="Status Active"
          label="Active"
          icon={<CheckCircle2 className="w-4 h-4" />}
          defaultChecked
        />

        <ToggleChip
          ariaLabel="Status Pending"
          label="Pending"
          icon={<Clock className="w-4 h-4" />}
        />

        <ToggleChip
          ariaLabel="Status Archived"
          label="Archived"
          icon={<Archive className="w-4 h-4" />}
        />

        <ToggleChip
          ariaLabel="Status Disabled"
          label="Disabled"
          icon={<Ban className="w-4 h-4" />}
          disabled
        />
      </div>
    </div>
  );
}
