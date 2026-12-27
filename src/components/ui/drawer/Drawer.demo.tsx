"use client";

import { Drawer } from "./Drawer";
import type { DrawerSide } from "./DrawerContext";
import { DrawerTrigger } from "./DrawerTrigger";
import { DrawerContent } from "./DrawerContent";

export { DrawerDefaultPreview, DrawerSidesPreview } from "@/registry/previews/drawer/DrawerPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const side = (values.side || "bottom") as DrawerSide;
  const wavy = values.wavy !== "false";

  return (
    <div className="flex w-full justify-center">
      <Drawer side={side} wavy={wavy}>
        <DrawerTrigger>
          <button className="rounded-radius px-4 py-2 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible">
            Open Drawer
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <div className="space-y-4 py-2">
            <h3 className="text-lg font-semibold text-fg">Quick Preferences</h3>
            <p className="text-sm text-fg-muted">
              Adjust workspace defaults or drag the handle to dismiss.
            </p>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
