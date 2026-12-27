"use client";

import React from "react";
import { cn } from "@/lib/cn";

export type ScrollAreaProps = {
  ariaLabel?: string;
  title?: string;
  items: string[];
  height?: string;
  className?: string;
  onItemSelect?: (item: string) => void;
};

export default function ScrollArea({
  ariaLabel,
  title,
  items,
  height = "300px",
  className,
  onItemSelect,
}: ScrollAreaProps) {
  return (
    <div
      aria-label={ariaLabel ?? title ?? "Scrollable content"}
      role="region"
      style={{ height }}
      tabIndex={0}
      className={cn(
        "flex w-full flex-col overflow-y-auto no-scrollbar overflow-x-hidden rounded-radius border border-border bg-surface p-2 shadow-sm focus-ring-visible",
        className
      )}
    >
      {title && (
        <h2 className="mb-2 px-1.5 pb-1 pt-1 text-xs font-semibold tracking-wider text-fg-muted uppercase">
          {title}
        </h2>
      )}

      <div className="flex flex-col gap-1 overflow-y-auto no-scrollbar max-h-full">
        {items.map((item, index) => (
          <button
            key={`${item}-${index}`}
            type="button"
            onClick={() => onItemSelect?.(item)}
            className="flex w-full items-center rounded-radius px-2 py-1.5 text-left text-sm text-fg transition-colors duration-100 hover:bg-subtle focus:bg-subtle focus-ring-visible"
          >
            <span className="truncate">{item}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
