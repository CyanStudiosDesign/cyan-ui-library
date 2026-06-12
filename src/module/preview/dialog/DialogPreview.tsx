"use client";

import * as React from "react";
import DialogUi from "@/components/ui/dialog/DialogUi";
import ModalUi from "@/components/ui/dialog/ModalUi";

export function DialogUncontrolledPreview() {
  return (
    <div className="w-full max-w-xl">
      <DialogUi />
    </div>
  );
}

export function DialogControlledPreview() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="w-full max-w-xl">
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