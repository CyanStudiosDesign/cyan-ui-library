"use client";

import { ThemeToggle } from "@/components/ui/theme/ThemeToggle";

export function ThemeToggleDefaultPreview() {
  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-sm font-medium text-fg">Interface Theme</span>

        <ThemeToggle />
      </div>
    </div>
  );
}

export function ThemeToggleSettingsPreview() {
  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-sm font-medium text-fg">Appearance Settings</span>

        <ThemeToggle />
      </div>
    </div>
  );
}

export function ThemeToggleDashboardPreview() {
  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-sm font-medium text-fg">Dashboard Theme</span>

        <ThemeToggle />
      </div>
    </div>
  );
}
