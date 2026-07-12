"use client";

import { Drawer } from "@/components/ui/drawer/Drawer";
import { DrawerTrigger } from "@/components/ui/drawer/DrawerTrigger";
import { DrawerContent } from "@/components/ui/drawer/DrawerContent";

export function DrawerDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <Drawer>
        <DrawerTrigger>
          <button className="rounded-radius px-4 py-2.5 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible">
            View Application Metrics
          </button>
        </DrawerTrigger>

        <DrawerContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-fg">
                Workspace Profile Data
              </h3>
              <p className="text-xs text-fg-muted mt-1">
                Review active environmental endpoints and deployment clusters
                synced across your regional servers.
              </p>
            </div>

            <div className="p-4 rounded-radius bg-subtle/50 border border-border space-y-2 font-mono text-xs text-fg-muted">
              <div className="flex justify-between">
                <span>Active Node:</span>
                <span className="text-success-strong">edge-worker-asia</span>
              </div>
              <div className="flex justify-between">
                <span>SSL Matrix:</span>
                <span className="text-fg font-medium">TLSv1.3 Certified</span>
              </div>
              <div className="flex justify-between">
                <span>Next Sync:</span>
                <span>July 3, 2026</span>
              </div>
            </div>

            <div className="pt-2">
              <button className="w-full py-2.5 bg-inverse text-fg-inverse text-xs font-semibold rounded-radius hover:opacity-90 transition-opacity focus-ring-visible">
                Acknowledge & Dismiss
              </button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function DrawerSidesPreview() {
  return (
    <div className="flex gap-4 items-center justify-center max-w-md">
      {/* 1. Top Panel Overlay Layout */}
      <Drawer side="top">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible">
            Top
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">Top Drawer</h3>
          <p className="text-sm text-fg-muted">
            Drops down gracefully from the top boundary track. Excellent for
            temporary global metrics grids.
          </p>
        </DrawerContent>
      </Drawer>

      {/* 2. Mobile-First Bottom Sheet Layout */}
      <Drawer side="bottom">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-primary text-fg-inverse rounded-radius text-sm font-medium hover:bg-primary-hover transition-colors focus-ring-visible">
            Bottom
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">Bottom Drawer</h3>
          <p className="text-sm text-fg-muted">
            Ideal for mobile dashboards and short settings panels. Swipe down on
            the handle bar to close.
          </p>
        </DrawerContent>
      </Drawer>

      {/* 3. Right-Side Overlay Sidebar Panel */}
      <Drawer side="right">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible">
            Right
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">Right Sidebar</h3>
          <p className="text-sm text-fg-muted">
            Commonly utilized for desktop navigation overlays, filter menus, and
            file inspections.
          </p>
        </DrawerContent>
      </Drawer>

      {/* 4. Left-Side Navigation Panel */}
      <Drawer side="left">
        <DrawerTrigger>
          <button className="px-4 py-2 bg-outline border border-border text-fg rounded-radius text-sm font-medium hover:bg-subtle transition-colors focus-ring-visible">
            Left
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <h3 className="text-base font-bold text-fg mb-2">
            Left Sidebar Menu
          </h3>
          <p className="text-sm text-fg-muted">
            Perfect configuration rule for supplementary collapsible navigation
            links or documentation indices.
          </p>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
