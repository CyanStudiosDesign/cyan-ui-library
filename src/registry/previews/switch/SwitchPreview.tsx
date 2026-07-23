"use client";

import Switch from "@/components/ui/switch/Switch";

export function SwitchDefaultPreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center">
          System Preferences
        </span>

        <Switch switchText="Dark Mode Option" />
        <Switch switchText="Enable Real-Time Logs" />
        <Switch switchText="Auto-Save Drafts" />
      </div>
    </div>
  );
}

export function SwitchNotificationsPreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center">
          Notifications
        </span>

        <Switch switchText="Email Alerts" />
        <Switch switchText="Push Notifications" />
        <Switch switchText="Weekly Reports" />
      </div>
    </div>
  );
}

export function SwitchWorkspacePreview() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center">
          Workspace Settings
        </span>

        <Switch switchText="Compact Layout" />
        <Switch switchText="Show Line Numbers" />
        <Switch switchText="Enable Autosync" />
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function SwitchVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xs mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      <div className="space-y-3">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">User Settings</span>
        <Switch switchText="Allow Push Notifications" />
        <Switch switchText="Remember Credentials" />
      </div>
    </div>
  );
}