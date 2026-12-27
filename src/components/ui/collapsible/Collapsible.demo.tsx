"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./Collapsible";

export { CollapsibleDefaultPreview, CollapsibleStandardPreview } from "@/registry/previews/collapsible/CollapsiblePreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const wavy = values.wavy !== "false";

  return (
    <div className="w-full max-w-md mx-auto">
      <Collapsible wavy={wavy} className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center justify-between p-3">
          <span className="font-medium text-sm text-fg">
            Repository Settings
          </span>
          <CollapsibleTrigger />
        </div>
        <CollapsibleContent>
          <div className="p-4 border-t border-border bg-subtle/40 text-xs text-fg-muted">
            Configure deployment keys, environment tokens, and webhook targets.
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
