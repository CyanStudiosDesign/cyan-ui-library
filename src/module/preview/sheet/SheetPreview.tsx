"use client";

import { Sheet } from "@/components/ui/sheet/sheet";

export function SheetDefaultPreview() {
  return (
    <div className="w-full max-w-md">
      <Sheet>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-fg">Filter Configuration</h3>

            <p className="text-xs text-fg-muted mt-1">
              Refine and scope the metrics workspace collection parameters
              currently displayed on your active layout cards.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">
                Environment Scope
              </label>

              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Production Edge Clusters</option>
                <option>Staging Core Sandboxes</option>
              </select>
            </div>
          </div>
        </div>
      </Sheet>
    </div>
  );
}

export function SheetSettingsPreview() {
  return (
    <div className="w-full max-w-md">
      <Sheet>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-fg">Workspace Settings</h3>

            <p className="text-xs text-fg-muted mt-1">
              Configure editor behavior and workspace preferences.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Theme</label>

              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>System</option>
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">
                Font Size
              </label>

              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        </div>
      </Sheet>
    </div>
  );
}

export function SheetProfilePreview() {
  return (
    <div className="w-full max-w-md">
      <Sheet>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-fg">Account Profile</h3>

            <p className="text-xs text-fg-muted mt-1">
              Manage personal information associated with your workspace.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Role</label>

              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Administrator</option>
                <option>Editor</option>
                <option>Viewer</option>
              </select>
            </div>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
