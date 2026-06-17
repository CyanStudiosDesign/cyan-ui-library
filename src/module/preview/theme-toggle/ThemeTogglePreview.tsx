"use client";

import { ThemeToggle } from "@/components/ui/theme/ThemeToggle";

export function ThemeToggleDefaultPreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-sm font-medium text-fg">Interface Theme</span>

        <ThemeToggle />
      </div>
    </div>
  );
}

export function ThemeToggleSettingsPreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-sm font-medium text-fg">Appearance Settings</span>

        <ThemeToggle />
      </div>
    </div>
  );
}

export function ThemeToggleDashboardPreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-sm font-medium text-fg">Dashboard Theme</span>

        <ThemeToggle />
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function ThemeToggleVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xs mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Symmetrical Dashboard Preferences Row */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-fg">Display Appearance</span>
          <span className="text-xs text-fg-muted">Switch between dark and light themes</span>
        </div>
        <ThemeToggle />
      </div>
    </div>
  );
}