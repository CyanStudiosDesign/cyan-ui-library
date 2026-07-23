"use client";

import { ContextMenu } from "@/components/ui/context-menu/ContextMenu";
import { ContextMenuContent } from "@/components/ui/context-menu/ContextMenuContent";
import { ContextMenuItem } from "@/components/ui/context-menu/ContextMenuItem";

const deployments = [
  { id: "1", name: "production-edge-worker", status: "Live", variant: "success" },
  { id: "2", name: "staging-api-gateway", status: "Live", variant: "success" },
  { id: "3", name: "auth-service-v2", status: "Idle", variant: "muted" },
];

function DeploymentRows() {
  return deployments.map((deployment) => (
    <ContextMenu key={deployment.id}>
      <div className="w-full flex items-center justify-between p-3.5 text-xs text-fg hover:bg-subtle/50 transition-colors cursor-context-menu">
        <span className="font-medium">{deployment.name}</span>
        <span 
          className={`px-2 py-0.5 rounded-full font-mono scale-90 ${
            deployment.variant === "success" 
              ? "bg-success-subtle text-success-strong" 
              : "bg-subtle text-fg-muted"
          }`}
        >
          {deployment.status}
        </span>
      </div>

      <ContextMenuContent>
        <ContextMenuItem>View Real-time Logs</ContextMenuItem>
        <ContextMenuItem>Inspect Edge Variables</ContextMenuItem>
        <ContextMenuItem separator />
        <ContextMenuItem>Restart Worker Thread</ContextMenuItem>
        <ContextMenuItem disabled>Rollback Deployment</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ));
}

export function ContextMenuDefaultPreview() {
  return (
    <div className="max-w-xl mx-auto">
      <ContextMenu>
        <div className="flex p-4 w-full h-48 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted">
          Right-click inside this canvas to trigger workspace file metrics.
        </div>

        <ContextMenuContent>
          <ContextMenuItem>View Project Details</ContextMenuItem>
          <ContextMenuItem>Duplicate Configuration</ContextMenuItem>
          <ContextMenuItem separator />
          <ContextMenuItem disabled>Download Source Logs</ContextMenuItem>
          <ContextMenuItem separator />
          <ContextMenuItem className="text-danger hover:bg-danger-subtle">
            Archive Workspace
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}

export function ContextMenuRowsPreview() {
  return (
    <div className="max-w-xl mx-auto">
      <div className="border border-border rounded-xl overflow-hidden bg-surface shadow-sm">
        <div className="p-4 border-b border-border bg-subtle/40 text-xs font-semibold text-fg">
          Active Deployments
        </div>
        <div className="divide-y divide-border">
          <DeploymentRows />
        </div>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function ContextMenuArrangementsPreview() {
  return (
    <div className="flex flex-col gap-10 w-full max-w-xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Canvas Test Area</span>
        <ContextMenu>
          <div className="flex w-full h-32 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted">
            Right-click anywhere here for file rules.
          </div>

          <ContextMenuContent>
            <ContextMenuItem>View Details</ContextMenuItem>
            <ContextMenuItem separator />
            <ContextMenuItem disabled>Unavailable Metric</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Data List Live Rows</span>
        <div className="border border-border rounded-xl overflow-hidden bg-surface shadow-sm">
          <div className="p-3 border-b border-border bg-subtle/40 text-xs font-semibold text-fg">Active Deployments</div>
          <div className="divide-y divide-border">
            <ContextMenu>
              <div className="w-full flex items-center justify-between p-3.5 text-xs text-fg hover:bg-subtle/50 transition-colors cursor-context-menu">
                <span className="font-medium">production-edge-worker</span>
                <span className="px-2 py-0.5 rounded-full bg-success-subtle text-success-strong font-mono scale-90">Live</span>
              </div>

              <ContextMenuContent>
                <ContextMenuItem>View Real-time Logs</ContextMenuItem>
                <ContextMenuItem>Inspect Edge Variables</ContextMenuItem>
                <ContextMenuItem separator />
                <ContextMenuItem>Restart Thread</ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </div>
        </div>
      </div>
    </div>
  );
}