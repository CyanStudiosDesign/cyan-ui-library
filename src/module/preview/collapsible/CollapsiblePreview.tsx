"use client";

import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

// --- Variant 1: Default Preview (With Always Visible Content Layer) ---
export function CollapsibleDefaultPreview() {
  return (
    <div className="w-full max-w-xl">
      <Collapsible>
        <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
          <span className="font-medium text-sm text-fg">Billing Profile Overview</span>
          <CollapsibleTrigger />
        </div>
        
        {/* Always Visible Summary Layer */}
        <CollapsibleContent alwaysVisible>
          <div className="p-3 border-x border-border bg-surface text-xs font-mono text-primary flex items-center justify-between">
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
  return (
    <div className="w-full max-w-xl">
      <Collapsible>
        <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
          <span className="font-medium text-sm text-fg">Advanced Repository Settings</span>
          <CollapsibleTrigger />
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