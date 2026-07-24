"use client";

import React from "react";

export type SelectGroupProps = {
  title: string;
  children: React.ReactNode;
  onSelect?: (value: string) => void;
  showDivider?: boolean;
};

export function SelectGroup({
  title,
  children,
  onSelect,
  showDivider = false,
}: SelectGroupProps) {
  return (
    <div className="flex flex-col py-1">
      <p className="px-1.5 pb-1.5 pt-1 text-xs font-semibold tracking-wider text-fg-muted uppercase">
        {title}
      </p>
      
      <div className="flex flex-col gap-1">
        {React.Children.map(children, (child) => {
          if (!React.isValidElement<{ onSelect?: (value: string) => void }>(child)) {
            return child;
          }

          return React.cloneElement(child, {
            onSelect,
          });
        })}
      </div>

      {showDivider && <hr className="-mx-2 my-1 border-t border-border/80" />}
    </div>
  );
}
