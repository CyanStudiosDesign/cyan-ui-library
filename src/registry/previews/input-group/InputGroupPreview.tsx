"use client";

import React, { useState } from "react";
import { Search, Mail, KeyRound, User, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input-group/InputGroup";

export function InputGroupDefaultPreview() {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="w-full max-w-md p-4 flex items-center justify-center mx-auto">
      <Input 
        icon={Search} 
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search active deployments..." 
      />
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function InputVariantsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* 1. Outline Variant (Default) */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Standard Outline Field</span>
        <Input variant="outline" icon={Search} placeholder="Search repositories..." />
      </div>

      {/* 2. Filled Variant */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Solid Subdued Fill</span>
        <Input variant="filled" icon={Mail} placeholder="Enter your email address" />
      </div>

      {/* 3. Ghost Variant */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Minimalist Backgroundless Frame</span>
        <Input variant="ghost" icon={KeyRound} placeholder="Enter configuration key..." />
      </div>
    </div>
  );
}

export function InputSizesStatesPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Height and Padding Scaling */}
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-fg-muted">Available Scaling Dimensions</span>
        <Input inputSize="sm" icon={User} placeholder="Small layout (sm)" />
        <Input inputSize="md" icon={User} placeholder="Medium layout (md)" />
        <Input inputSize="lg" icon={User} placeholder="Large layout (lg)" />
      </div>

      {/* Category 2: Validation Error Alerts & Locked Inputs */}
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-fg-muted">Validation & Interaction States</span>
        {/* Error Alert State */}
        <Input hasError icon={AlertCircle} placeholder="Invalid field entries discovered" />
        {/* Disabled Deactivated State */}
        <Input disabled icon={User} placeholder="Deactivated field content" />
      </div>
    </div>
  );
}