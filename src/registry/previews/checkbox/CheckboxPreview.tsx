"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox/Checkbox";

// --- Variant 1: Default Preview (Card Style) ---
export function CheckboxCardDefaultPreview() {
  return (
    <label className="flex items-center gap-3 p-4 max-w-sm bg-surface border border-border rounded-lg cursor-pointer select-none hover:bg-subtle/50 transition-colors duration-200">
      <Checkbox id="card-default" />
      <span className="text-base font-medium text-fg">Default Action</span>
    </label>
  );
}

// --- Variant 2: Disabled State ---
export function CheckboxDisabledPreview() {
  return (
    <div className="max-w-md">
      <label className="flex items-center gap-3 cursor-not-allowed select-none opacity-60">
        <Checkbox id="disabled-state" disabled defaultChecked />
        <span className="text-sm font-medium text-fg">Disabled option state</span>
      </label>
    </div>
  );
}

// --- Variant 3: Standard Field Layout with Description ---
export function CheckboxWithDescriptionPreview() {
  return (
    <div className="max-w-md">
      <div className="flex items-start gap-3">
        <Checkbox id="with-desc" />
        
        <label 
          htmlFor="with-desc" 
          className="flex flex-col gap-1 cursor-pointer select-none"
        >
          <span className="text-base font-medium text-fg leading-none">Enable Notifications</span>
          <span className="text-sm text-fg-muted font-normal">
            Receive real-time push alerts regarding automated software updates and system infrastructure events.
          </span>
        </label>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function CheckboxVariantsPreview() {
  const [checked, setChecked] = React.useState(false);

  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Operational Form Check Field with Descriptions */}
      <div className="flex flex-col gap-1">
        <span className="text-xs font-semibold text-fg-muted mb-1">Active Choice Settings</span>
        <div className="flex items-start gap-2.5">
          <Checkbox id="sync-opt" checked={checked} onChange={setChecked} className="mt-0.5" />
          <div className="grid gap-1">
            <label htmlFor="sync-opt" className="text-sm font-medium text-fg leading-none cursor-pointer select-none">
              Enable real-time push updates
            </label>
            <p className="text-xs text-fg-muted">
              Automatically sync and fire system analytics logs straight to your active workspace monitor.
            </p>
          </div>
        </div>
      </div>

      {/* Category 2: Locked Non-Interactive Component Layout */}
      <div className="flex flex-col gap-1 pt-4 border-t border-border">
        <span className="text-xs font-semibold text-fg-muted mb-1">Deactivated Option Variant</span>
        <div className="flex items-center gap-2.5 opacity-60">
          <Checkbox id="lock-opt" disabled defaultChecked />
          <label htmlFor="lock-opt" className="text-sm font-medium text-fg cursor-not-allowed select-none">
            Restricted administrative override
          </label>
        </div>
      </div>
    </div>
  );
}