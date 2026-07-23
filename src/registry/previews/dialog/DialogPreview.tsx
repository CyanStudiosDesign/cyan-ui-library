"use client";

import * as React from "react";
import DialogUi from "@/components/ui/dialog/DialogUi";
import ModalUi from "@/components/ui/dialog/ModalUi";

export function DialogUncontrolledPreview() {
  return (
    <div className="max-w-xl mx-auto">
      <DialogUi />
    </div>
  );
}

export function DialogControlledPreview() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex flex-col items-center gap-4 p-6 bg-surface border border-border rounded-xl">
        <p className="text-xs text-fg-muted text-center">
          Drive modal presentation layer from any external navbar or profile dashboard action container.
        </p>
        
        <button 
          onClick={() => setIsOpen(true)} 
          className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors"
        >
          Trigger Custom Profile Form
        </button>

        {isOpen && (
          <ModalUi handleClose={() => setIsOpen(false)} />
        )}
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function DialogArrangementsPreview() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="flex flex-col md:flex-row items-start gap-10 w-full max-w-3xl mx-auto">
      {/* Category 1: Self-Contained Standalone Button (Uncontrolled) */}
      <div className="flex flex-col gap-2 p-4 bg-subtle/30 rounded-xl border border-border w-full">
        <span className="text-xs font-semibold text-fg-muted">Self-Contained Trigger</span>
        <DialogUi />
      </div>

      {/* Category 2: Programmatic Controlled Linkage */}
      <div className="flex flex-col gap-2 p-4 bg-subtle/30 rounded-xl border border-border w-full">
        <span className="text-xs font-semibold text-fg-muted">External Layout Action</span>
        <button 
          onClick={() => setIsOpen(true)} 
          className="w-max px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors"
        >
          Trigger Custom Profile Form
        </button>

        {isOpen && (
          <ModalUi handleClose={() => setIsOpen(false)} />
        )}
      </div>
    </div>
  );
}