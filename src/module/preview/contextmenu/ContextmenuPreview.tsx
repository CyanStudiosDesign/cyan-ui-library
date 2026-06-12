"use client";

import { ContextMenu } from "@/components/ui/contextmenu/ContextMenu";
import { ContextMenuContent } from "@/components/ui/contextmenu/ContextMenuContent";
import { ContextMenuItem } from "@/components/ui/contextmenu/ContextMenuItem";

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
    <div className="w-full max-w-xl">
      <ContextMenu>
        <div className="flex w-full h-48 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted">
          Right-click inside this canvas to trigger workspace file metrics.
        </div>

        <ContextMenuContent>
          <ContextMenuItem>View Project Details</ContextMenuItem>
          <ContextMenuItem>Duplicate Configuration</ContextMenuItem>
          <ContextMenuItem separator />
          <ContextMenuItem disabled>Download Source Logs</ContextMenuItem>
          <ContextMenuItem separator />
          <div className="text-danger hover:bg-danger-subtle rounded-md">
            <ContextMenuItem>Archive Workspace</ContextMenuItem>
          </div>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}

export function ContextMenuRowsPreview() {
  return (
    <div className="w-full max-w-xl">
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