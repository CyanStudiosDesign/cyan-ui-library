"use client";

import { Bell, Download, Layers, MousePointer, Palette, Rocket, Settings, Type } from "lucide-react";
import { BranchedMenu, type BranchedMenuItem, type BranchedMenuProps } from "@/components/ui/branched-menu";

const items: BranchedMenuItem[] = [
  {
    label: "Getting started",
    children: [
      { value: "installation", label: "Installation", icon: <Download /> },
      { value: "quick-start", label: "Quick start", icon: <Rocket /> },
      { value: "configuration", label: "Configuration", icon: <Settings /> },
      { value: "theming", label: "Theming", icon: <Palette /> },
    ],
  },
  {
    label: "Components",
    children: [
      { value: "buttons", label: "Buttons", icon: <MousePointer /> },
      { value: "typography", label: "Typography", icon: <Type /> },
      { value: "overlays", label: "Overlays", icon: <Layers /> },
      { value: "toasts", label: "Toasts", icon: <Bell /> },
    ],
  },
];

export function BranchedMenuPreview(props: Omit<BranchedMenuProps, "items">) {
  return <BranchedMenu items={items} {...props} />;
}

export function BranchedMenuDefaultPreview() {
  return <BranchedMenuPreview />;
}
