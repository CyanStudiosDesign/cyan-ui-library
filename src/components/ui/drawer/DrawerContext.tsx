"use client";

import { createContext, useContext, useState } from "react";

export type DrawerSide = "top" | "bottom" | "left" | "right";

interface DrawerContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  isDragging: boolean;
  setIsDragging: (dragging: boolean) => void;
  currentOffset: number;
  setCurrentOffset: (offset: number) => void;
  side: DrawerSide;
  wavy: boolean;
}

const DrawerContext = createContext<DrawerContextType | null>(null);

export function useDrawer() {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error("Drawer components must be used inside Drawer");
  }
  return context;
}

interface DrawerProviderProps {
  children: React.ReactNode;
  side: DrawerSide;
  wavy?: boolean;
}

export function DrawerProvider({ children, side, wavy = true }: DrawerProviderProps) {
  const [open, setOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [currentOffset, setCurrentOffset] = useState(0);

  return (
    <DrawerContext.Provider
      value={{
        open,
        setOpen,
        isDragging,
        setIsDragging,
        currentOffset,
        setCurrentOffset,
        side,
        wavy,
      }}
    >
      {children}
    </DrawerContext.Provider>
  );
}
