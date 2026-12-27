"use client";

import { CommandTabs } from "./CommandTabs";

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <div className="flex w-full items-center justify-center py-4">
      <CommandTabs
        smoothness={Number(values.smoothness ?? 0.5)}
        tabRadius={Number(values.tabRadius ?? 12)}
        hoverPreview={values.hoverPreview === "true"}
        showTabs={values.showTabs !== "false"}
        showCopy={values.showCopy !== "false"}
      />
    </div>
  );
}

export function CommandTabsDefaultPreview() {
  return (
    <div className="flex w-full items-center justify-center py-4">
      <CommandTabs />
    </div>
  );
}

export function CommandTabsHoverPreview() {
  return (
    <div className="flex w-full items-center justify-center py-4">
      <CommandTabs hoverPreview tabRadius={8} smoothness={0.35} />
    </div>
  );
}
