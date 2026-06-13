import { cn } from "@/lib/utils";
import React from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({ disabled, className, ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-4">
      <textarea
        disabled={disabled}
        className={cn(
          "w-full resize-y border border-border bg-canvas rounded-md px-3 py-2 text-base md:text-sm placeholder:text-fg-muted focus-visible:outline-none  disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        placeholder="Type your message here..."
        {...props}
      />
    </div>
  );
}