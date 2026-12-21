"use client";

import { cn } from "@/lib/cn";
import React from "react";

export type SelectItemProps = {
  children: React.ReactNode;
  value?: string;
  onSelect?: (value: string) => void;
  selectedValue?: string;
};

export function SelectItem({ children, value, onSelect, selectedValue }: SelectItemProps) {
  const optionValue = value ?? (typeof children === "string" ? children : undefined);
  return (
    <button
      type="button"
      role="option"
      aria-selected={optionValue !== undefined && optionValue === selectedValue}
      tabIndex={-1}
      onClick={() => {
        if (optionValue !== undefined) onSelect?.(optionValue);
      }}
      className={cn(
        "flex w-full items-center rounded-radius px-2 py-1.5 text-left text-sm text-fg transition-colors outline-none",
        "hover:bg-subtle focus:bg-subtle focus-ring-visible"
      )}
    >
      <span className="truncate">{children}</span>
    </button>
  );
}
