"use client";

import React from "react";

type SelectGroupProps = {
  title: string;
  children: React.ReactNode;
  onSelect?: (value: string) => void;
  showDivider?: boolean;
};

export function SelectGroup({
  title,
  children,
  onSelect,
  showDivider = true,
}: SelectGroupProps) {
  return (
    <div
      className={`
  px-[var(--spacing-4)]
  py-[var(--spacing-2)]
    ${showDivider ? "border-b border-[var(--color-border)]" : ""}
      `}
    >
      <p className="text-sm font-medium text-[var(--color-fg-muted)]">
        {title}
      </p>
      <div className="mt-1">
        {React.Children.map(children, (child: any) =>
          React.cloneElement(child, {
            onSelect,
          }),
        )}
      </div>
    </div>
  );
}
