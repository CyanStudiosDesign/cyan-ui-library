"use client";

import { SidebarProvider } from "@/components/providers/sidebar";
import Sidebar from "@/components/ui/sidebar";

export function SidebarDefaultPreview() {
  return (
    <div className="w-full mx-auto">
      <div className="flex min-h-[380px] w-full items-start border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
        <SidebarProvider>
          <Sidebar className="h-auto self-stretch" />

          <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
            Toggle the header panel anchor or expand the collapsible navigation links to test interactive state interpolation.
          </div>
        </SidebarProvider>
      </div>
    </div>
  );
}

export function SidebarWorkspacePreview() {
  return (
    <div className="w-full mx-auto">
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
    <div className="w-full mx-auto">
      <div className="flex min-h-125 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
        <SidebarProvider>
          <Sidebar />

           central layout tracking workspace logic updates 
           central console workspace row 
          <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
            Dashboard content area reacting to sidebar expansion and collapse.
          </div>
        </SidebarProvider>
      </div>
    </div>
  );
}

// Aliased layout hook for backwards tracking provider context indices template map rules
export function SidebarInteractivePreview() {
  return <SidebarDefaultPreview />;
}