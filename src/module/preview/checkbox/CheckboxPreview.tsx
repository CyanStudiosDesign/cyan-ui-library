"use client";

import { Checkbox } from "@/components/ui/checkbox/CheckBox";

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
        {/* Passing the disabled prop explicitly to the component */}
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