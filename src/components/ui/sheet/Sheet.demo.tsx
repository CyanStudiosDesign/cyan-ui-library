"use client";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  type SheetSide,
} from "./sheet";

export { SheetDefaultPreview, SheetSettingsPreview, SheetProfilePreview } from "@/registry/previews/sheet/SheetPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  const side = (values.side || "right") as SheetSide;
  const wavy = values.wavy !== "false";

  return (
    <div className="flex w-full justify-center">
      <Sheet side={side} wavy={wavy}>
        <SheetTrigger>Open Sheet</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Workspace Settings</SheetTitle>
            <SheetDescription>
              Configure editor behavior and panel preferences.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
