import { cn } from "@/lib/utils";
import React from "react";

interface CheckboxDescriptionProps {
  children: React.ReactNode;
}
export function CheckboxDescription({ children }: CheckboxDescriptionProps) {
  return (
    <div
      className={cn(
        "text-sm sm:text-base text-fg px-6 sm:px-8 py-1 sm:py-2 w-full",
      )}
    >
      {children}
    </div>
  );
}
