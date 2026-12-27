"use client";

import { DrawerProvider, DrawerSide } from "./DrawerContext";

export interface DrawerProps {
  children: React.ReactNode;
  side?: DrawerSide;
  wavy?: boolean;
}

export function Drawer({ children, side = "bottom", wavy = true }: DrawerProps) {
  return (
    <DrawerProvider side={side} wavy={wavy}>
      {children}
    </DrawerProvider>
  );
}