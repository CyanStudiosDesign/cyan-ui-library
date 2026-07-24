"use client";
import { cn } from "@/lib/cn";
import React from "react";

export interface FieldLabelProps {
  children: React.ReactNode;
  htmlFor: string;
  className?: string;
  optional?: boolean;
  required?: boolean;
}

export function FieldLabel({
  children,
  htmlFor,
  className,
  optional = false,
  required = false,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "flex w-fit items-center gap-1 text-sm font-medium text-fg mb-1.5 select-none",
        className,
      )}
    >
      <span>{children}</span>
      {required && (
        <span className="text-danger" aria-hidden="true">
          *
        </span>
      )}
      {optional && (
        <span className="text-xs font-normal text-fg-muted">(optional)</span>
      )}
    </label>
  );
}
