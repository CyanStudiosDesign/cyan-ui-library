"use client";

import { Drawer } from "@/components/ui/drawer/Drawer";
import { DrawerTrigger } from "@/components/ui/drawer/DrawerTrigger";
import { DrawerContent } from "@/components/ui/drawer/DrawerContent";

export function DrawerDefaultPreview() {
  return (
    <div className="w-full max-w-xl justify-center flex">
      <Drawer side="top">
        <DrawerTrigger>
          <button className="rounded-lg px-4 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary-hover transition-colors shadow-sm">
            View Application Metrics
          </button>
        </DrawerTrigger>

        <DrawerContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-fg">Workspace Profile Data</h3>
              <p className="text-xs text-fg-muted mt-1">Review active environmental endpoints and deployment clusters synced across your regional servers.</p>
            </div>
            
            <div className="p-4 rounded-xl bg-subtle/50 border border-border space-y-2 font-mono text-xs text-fg-muted">
              <div className="flex justify-between"><span>Active Node:</span><span className="text-success-strong">edge-worker-asia</span></div>
              <div className="flex justify-between"><span>SSL Matrix:</span><span className="text-fg font-medium">TLSv1.3 Certified</span></div>
              <div className="flex justify-between"><span>Next Sync:</span><span>July 3, 2026</span></div>
            </div>

            <div className="pt-2">
              <button className="w-full py-2.5 bg-inverse text-fg-inverse text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity">
                Acknowledge & Dismiss
              </button>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}