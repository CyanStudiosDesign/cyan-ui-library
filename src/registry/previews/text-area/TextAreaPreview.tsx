"use client";

import { TextArea } from "@/components/ui/text-area";

export function TextareaDefaultPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2 mx-auto">
      <label className="text-xs font-medium text-fg-muted">
        Feedback
      </label>
      <TextArea placeholder="Share how this component feels..." />
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function TextareaVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
      {/* Category 1: Standard Operational Input */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-fg-muted">Active Input Box</span>
        <TextArea placeholder="Type or paste long form content..." />
      </div>

      {/* Category 2: Locked Read-Only State Field */}
      {/* <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Deactivated Read-Only Frame</span>
        <TextArea disabled placeholder="This field input option is closed." />
      </div> */}
    </div>
  );
}
