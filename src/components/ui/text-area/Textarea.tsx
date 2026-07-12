"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  autoResize?: boolean;
  maxAutoHeight?: number;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      autoResize = true,
      disabled,
      className,
      maxAutoHeight = 200,
      onChange,
      placeholder = "Type your message here...",
      ...props
    },
    ref
  ) => {
    const internalRef = useRef<HTMLTextAreaElement>(null);
    const [isScrollable, setIsScrollable] = useState(false);

    useImperativeHandle(ref, () => internalRef.current as HTMLTextAreaElement);

    const adjustHeight = useCallback(() => {
      const textarea = internalRef.current;
      if (!textarea || !autoResize) return;

      textarea.style.height = "auto";

      const nextHeight = textarea.scrollHeight;

      if (nextHeight >= maxAutoHeight) {
        textarea.style.height = `${maxAutoHeight}px`;
        setIsScrollable(true);
      } else {
        textarea.style.height = `${nextHeight}px`;
        setIsScrollable(false);
      }
    }, [autoResize, maxAutoHeight]);

    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      adjustHeight();
      onChange?.(e);
    };

    useEffect(() => {
      adjustHeight();
    }, [adjustHeight, props.value]);

    return (
      <div className="w-full flex flex-col group">
        <div className="relative w-full flex items-center">
          <textarea
            {...props}
            ref={internalRef}
            disabled={disabled}
            onChange={handleTextChange}
            placeholder={placeholder}
            rows={props.rows ?? 1}
            className={cn(
              "w-full min-h-11 max-h-50 resize-none text-sm text-fg transition-all outline-none",
              "bg-canvas border-2 border-border rounded-radius px-4 py-2 shadow-inner no-scrollbar",
              "placeholder:text-fg-muted",
              "focus-ring-visible focus:border-border-strong",
              "aria-invalid:border-danger",
              "disabled:cursor-not-allowed disabled:opacity-40",

              autoResize && (isScrollable ? "overflow-y-auto" : "overflow-hidden"),

              className
            )}
          />
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
