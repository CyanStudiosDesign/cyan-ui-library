"use client";

import * as React from "react";
import { FieldLabel } from "@/components/ui/field-label";

export function FieldLabelDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <div className="w-full max-w-sm space-y-1.5">
        <FieldLabel htmlFor="user-email">Email Address</FieldLabel>
        <input 
          id="user-email" 
          type="email" 
          placeholder="name@example.com"
          className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-border-strong transition-colors"
        />
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function FieldLabelPairingsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto">
      {/* Category 1: Standard Text Field Pairing */}
      <div className="flex flex-col gap-1.5">
        <FieldLabel htmlFor="user-name">Full Name</FieldLabel>
        <input 
          id="user-name" 
          type="text" 
          placeholder="John Doe"
          className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-border-strong transition-colors"
        />
      </div>

      {/* Category 2: Password Field Pairing */}
      <div className="flex flex-col gap-1.5">
        <FieldLabel htmlFor="user-token">
          Security Access Token
        </FieldLabel>
        <input 
          id="user-token" 
          type="password" 
          placeholder="••••••••"
          className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-border-strong transition-colors"
        />
      </div>
    </div>
  );
}