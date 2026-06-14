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
    <div className="w-full max-w-xl">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <div
          className={cn(
            "flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl transition-all duration-200",
            isOpen ? "border-b-transparent" : "rounded-b-none border-b"
          )}
        >
          <span className="font-medium text-sm text-fg">Billing Profile Overview</span>
          <CollapsibleTrigger>
              <ChevronDown className={cn("h-4 w-4 text-fg-muted transition-transform duration-200", isOpen && "rotate-180")} />
          </CollapsibleTrigger>
        </div>
        
        {/* Always Visible Summary Layer */}
        <CollapsibleContent alwaysVisible>
          <div 
            className={cn(
              "p-3 border-x border-b border-border bg-surface text-xs font-mono text-primary flex items-center justify-between transition-all duration-200",
              isOpen ? "border-b-transparent" : "rounded-b-xl"
            )}
          >
            <span>Current Plan: Premium Enterprise</span>
            <span className="font-bold">$49.00/mo</span>
          </div>
        </CollapsibleContent>

        {/* Conditional Expanded Meta Layer */}
        <CollapsibleContent>
          <div className="p-4 border-x border-b border-border bg-subtle/40 text-xs text-fg-muted rounded-b-xl flex flex-col gap-1.5">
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
    <div className="w-full max-w-xl">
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