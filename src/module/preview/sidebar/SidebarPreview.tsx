"use client";

import { SidebarProvider } from "@/components/ui/provider/SidebarProvider";
import Sidebar from "@/components/ui/sidebar/Sidebar";

export function SidebarDefaultPreview() {
  return (
    <div className="w-full">
      <div className="flex min-h-125 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
        <SidebarProvider>
          <Sidebar />

          <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
            Toggle the header panel anchor or expand the collapsable navigation
            links to test interactive state interpolation.
          </div>
        </SidebarProvider>
      </div>
    </div>
  );
}

export function SidebarWorkspacePreview() {
  return (
    <div className="w-full">
      <div className="flex min-h-125 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
        <SidebarProvider>
          <Sidebar />

          <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
            Workspace viewport synchronized with sidebar navigation state.
          </div>
        </SidebarProvider>
      </div>
    </div>
  );
}

export function SidebarDashboardPreview() {
  return (
    <div className="w-full">
      <div className="flex min-h-125 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
        <SidebarProvider>
          <Sidebar />

          <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
            Dashboard content area reacting to sidebar expansion and collapse.
          </div>
        </SidebarProvider>
      </div>
    </div>
  );
}
