"use client";

import { Drawer } from "@/components/ui/drawer";
import { DrawerTrigger } from "@/components/ui/drawer";
import { DrawerContent } from "@/components/ui/drawer";

export function DrawerDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex mx-auto">
      <Drawer>
        <DrawerTrigger>
          <button className="rounded-radius px-4 py-2 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible">
            Open Drawer
          </button>
        </DrawerTrigger>

        <DrawerContent>
          <div className="min-h-[40vh] space-y-6 py-4 flex flex-col justify-between">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-fg">
                Quick Preferences
              </h3>
              <p className="text-sm text-fg-muted">
                Adjust workspace defaults or drag the handle to dismiss.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-radius border border-border bg-subtle/40 p-4">
                <p className="text-xs text-fg-muted">Region</p>
                <p className="mt-1 text-sm font-medium text-fg">us-east-1</p>
              </div>
              <div className="rounded-radius border border-border bg-subtle/40 p-4">
                <p className="text-xs text-fg-muted">Runtime</p>
                <p className="mt-1 text-sm font-medium text-fg">Edge v2</p>
              </div>
              <div className="rounded-radius border border-border bg-subtle/40 p-4">
                <p className="text-xs text-fg-muted">Status</p>
                <p className="mt-1 text-sm font-medium text-success-strong">Healthy</p>
              </div>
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
    <div className="flex gap-4 items-center justify-center w-full max-w-7xl px-8 sm:px-16 mx-auto">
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
