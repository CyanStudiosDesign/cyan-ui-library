"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible/Collapsible";
import { cn } from "@/lib/utils";

// --- Variant 1: Default Preview (With Always Visible Content Layer) ---
export function CollapsibleDefaultPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-xl mx-auto">
      <Collapsible 
        open={isOpen} 
        onOpenChange={setIsOpen}
        className="overflow-hidden rounded-xl border border-border bg-surface"
      >
        <div className="flex items-center justify-between p-3 transition-colors duration-200">
          <span className="font-medium text-sm text-fg">Billing Profile Overview</span>
          <CollapsibleTrigger />
        </div>
        
        <div className="p-3 border-t border-border text-xs font-mono text-primary flex items-center justify-between">
          <span>Current Plan: Premium Enterprise</span>
          <span className="font-bold">$49.00/mo</span>
        </div>

        <CollapsibleContent>
          <div className="p-4 border-t border-border bg-subtle/40 text-xs text-fg-muted flex flex-col gap-1.5">
            <p>Next automatic renewal date: July 3, 2026</p>
            <p>Payment Method: Visa ending in 4242</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

// --- Variant 2: Standard Preview (Trigger and Expandable Content Only) ---
export function CollapsibleStandardPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-xl mx-auto">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div
          className={cn(
            "flex items-center justify-between p-3 bg-surface border border-border transition-all duration-200",
            isOpen ? "rounded-t-xl border-b-transparent" : "rounded-xl"
          )}
        >
          <span className="font-medium text-sm text-fg">Advanced Repository Settings</span>
          
          <CollapsibleTrigger className="p-1 w-8 h-8 hover:bg-subtle rounded-md transition-colors focus-ring-visible">
            <ChevronDown className={cn("h-4 w-4 text-fg-muted transition-transform duration-200", isOpen && "rotate-180")} />
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent>
          <div className="p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted flex flex-col gap-2 rounded-b-xl">
            <p>Configure internal deployment keys, environmental security tokens, and fallback webhook destinations.</p>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function CollapsibleArrangementsPreview() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-xl mx-auto">
      {/* Category 1: Standard Toggle Box */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Standard Setting Panel</span>
        <Collapsible>
          <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
            <span className="font-medium text-sm text-fg">Advanced Settings</span>
            <CollapsibleTrigger />
          </div>
          <CollapsibleContent>
            <div className="p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted rounded-b-xl">
              <p>Configure your secure key variables and active cloud environment destinations.</p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Category 2: Persistent Summary Layer */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Persistent Status Overview</span>
        <Collapsible>
          <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
            <span className="font-medium text-sm text-fg">Billing Profile Overview</span>
            <CollapsibleTrigger />
          </div>
          
          <CollapsibleContent alwaysVisible>
            <div className="p-3 border-x border-border bg-surface text-xs font-mono text-primary flex items-center justify-between">
              <span>Current Plan: Premium Enterprise</span>
              <span className="font-bold">$49.00/mo</span>
            </div>
          </CollapsibleContent>

          <CollapsibleContent>
            <div className="p-4 border-x border-b border-border bg-subtle/40 text-xs text-fg-muted rounded-b-xl flex flex-col gap-1.5">
              <p>Next automatic renewal date: July 3, 2026</p>
              <p>Payment Method: Visa ending in 4242</p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}