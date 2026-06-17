"use client";

import { SidebarProvider } from "@/components/ui/provider/SidebarProvider";

export function SidebarProviderDefaultPreview() {
  return (
    <div className="w-full mx-auto">
      <SidebarProvider>
        <div className="flex h-112.5 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
          {/* Left Sidebar Frame Container */}
          <div className="w-64 bg-surface border-r border-border p-4 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-sm font-bold text-fg block px-2">
                Console Matrix
              </span>

              <div className="space-y-1">
                <button className="w-full flex items-center justify-between p-2 rounded-lg text-xs text-fg hover:bg-subtle font-medium">
                  <span>Playground Hub</span>
                  <span className="text-[10px] text-fg-subtle">⌘1</span>
                </button>
              </div>
            </div>
          </div>

          {/* Active Workspace Viewport */}
          <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
            Central console view tracking provider context indices.
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}

export function SidebarProviderNavigationPreview() {
  return (
    <div className="w-full mx-auto">
      <SidebarProvider>
        <div className="flex h-112.5 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
          <div className="w-64 bg-surface border-r border-border p-4">
            <div className="space-y-4">
              <span className="text-sm font-bold text-fg block px-2">
                Navigation
              </span>

              <div className="space-y-1">
                <button className="w-full p-2 rounded-lg text-left text-xs font-medium bg-subtle">
                  Dashboard
                </button>

                <button className="w-full p-2 rounded-lg text-left text-xs font-medium hover:bg-subtle">
                  Analytics
                </button>

                <button className="w-full p-2 rounded-lg text-left text-xs font-medium hover:bg-subtle">
                  Settings
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 flex items-center justify-center text-xs text-fg-muted">
            Main application workspace.
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}

export function SidebarProviderWorkspacePreview() {
  return (
    <div className="w-full mx-auto">
      <SidebarProvider>
        <div className="flex h-112.5 w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
          <div className="w-64 bg-surface border-r border-border p-4">
            <div className="space-y-4">
              <span className="text-sm font-bold text-fg block px-2">
                Projects
              </span>

              <div className="space-y-1">
                <button className="w-full p-2 rounded-lg text-left text-xs font-medium hover:bg-subtle">
                  Design System
                </button>

                <button className="w-full p-2 rounded-lg text-left text-xs font-medium bg-subtle">
                  Documentation
                </button>

                <button className="w-full p-2 rounded-lg text-left text-xs font-medium hover:bg-subtle">
                  Marketing Site
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 flex items-center justify-center text-xs text-fg-muted">
            Active project workspace connected through provider context.
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}

// Aliased layout hook for backwards document preview compatibility mapping
export function SidebarProviderBasicPreview() {
  return <SidebarProviderDefaultPreview />;
}