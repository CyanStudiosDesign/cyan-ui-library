"use client";

import { Textarea } from "@/components/ui/text-area/TextArea";

export function TextareaDefaultPreview() {
  return (
    <div className="w-full max-w-xl rounded-xl border border-border bg-surface p-6 mx-auto">
      <Textarea />
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function TextareaVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Standard Operational Input */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-fg-muted">Active Input Box</span>
        <Textarea placeholder="Type or paste long form content..." />
      </div>

      {/* Category 2: Locked Read-Only State Field */}
      {/* <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Deactivated Read-Only Frame</span>
        <Textarea disabled placeholder="This field input option is closed." />
      </div> */}
    </div>
  );
}