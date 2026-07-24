"use client";

import { cn } from "@/lib/cn";
import React from "react";

export type SelectItemProps = {
  children: React.ReactNode;
  onSelect?: (value: string) => void;
};

export function SelectItem({ children, onSelect }: SelectItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(children as string)}
      className={cn(
        "flex w-full items-center rounded-radius px-2 py-1.5 text-left text-sm text-fg transition-colors outline-none",
        "hover:bg-subtle focus:bg-subtle focus-ring-visible"
      )}
    >
      <span className="truncate">{children}</span>
    </button>
  );
}
