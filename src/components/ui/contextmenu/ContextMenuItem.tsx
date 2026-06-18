"use client";

import { cn } from "@/lib/utils";

interface ContextMenuItemProps {
  children?: React.ReactNode;
  separator?: boolean;
  disabled?: boolean;
  className?: string;
}

export function ContextMenuItem({
  children,
  separator,
  disabled,
  className
}: ContextMenuItemProps) {
  if (separator) {
    return <hr 
        // 3. Merge custom classNames onto the separator if needed
        className={cn("-mx-4 my-1 border-t border-border/80", className)} 
      />;
  }

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "flex w-full items-center justify-between rounded-3xl", 
        "px-3 py-2",         
        "text-left text-sm text-fg",  
        "transition-colors",
        "hover:bg-subtle focus:bg-subtle focus:outline-none",
        "disabled:opacity-50 disabled:cursor-not-allowed"
      )}
    >
      <div className="flex w-full items-center gap-2">
        {children}
      </div>
    </button>
  );
}