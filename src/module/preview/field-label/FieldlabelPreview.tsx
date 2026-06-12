"use client";

import { FieldLabel } from "@/components/ui/field-label/Fieldlabel";

export function FieldLabelDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex">
      <div className="w-full max-w-sm space-y-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <FieldLabel htmlFor="user-email">Email Address</FieldLabel>
        <input 
          id="user-email" 
          type="email" 
          placeholder="name@example.com"
          className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors"
        />
      </div>
    </div>
  );
}