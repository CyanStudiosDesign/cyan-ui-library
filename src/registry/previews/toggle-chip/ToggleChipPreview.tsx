"use client";

import { ToggleChip } from "@/components/ui/toggle-chip";
import * as React from "react";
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
  Laptop,
  Heart
} from "lucide-react";

export function ToggleChipDefaultPreview() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm justify-center">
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
    <div className="max-w-md mx-auto">
      <div className="flex flex-col gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm items-center">
        <span className="text-xs text-center font-semibold text-fg-muted uppercase tracking-wider">
          Active Categories
        </span>

        <div className="flex flex-wrap gap-2 justify-center">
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
    <div className="max-w-md mx-auto">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm justify-center">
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

// --- Add-on Section: Extra Combined Document Previews ---
export function ToggleChipVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Standard Choice Row featuring Icons */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Available Topics</span>
        <div className="flex flex-wrap gap-2">
          <ToggleChip ariaLabel="Tech topic" label="Technology" icon={<Laptop className="w-4 h-4" />} defaultChecked />
          <ToggleChip ariaLabel="Health topic" label="Wellness" icon={<Heart className="w-4 h-4" />} />
        </div>
      </div>

      {/* Category 2: Display Sizes Layout Scale */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Display Scales</span>
        <div className="flex flex-wrap gap-2 items-center">
          <ToggleChip size="sm" ariaLabel="Small chip" label="Small (sm)" />
          <ToggleChip size="md" ariaLabel="Medium chip" label="Medium (md)" />
          <ToggleChip size="lg" ariaLabel="Large chip" label="Large (lg)" />
        </div>
      </div>

      {/* Category 3: Visual Outline Variations */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Visual Themes</span>
        <div className="flex flex-wrap gap-2">
          <ToggleChip variant="secondary" ariaLabel="Secondary format" label="Secondary Outline" />
          <ToggleChip variant="no_outline" ariaLabel="Borderless format" label="Minimal Flat" />
        </div>
      </div>
    </div>
  );
}