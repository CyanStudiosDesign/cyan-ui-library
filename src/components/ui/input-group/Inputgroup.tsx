"use client";

import React, { forwardRef } from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { GlassLayer } from "@/lib/liquid-glass/glass-layer";

export type InputSize = "sm" | "md" | "lg";
export type InputVariant = "outline" | "filled" | "ghost" | "liquid";

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  icon?: LucideIcon;
  rightIcon?: LucideIcon;
  inputSize?: InputSize;
  variant?: InputVariant;
  hasError?: boolean;
  iconClassName?: string;
  rightIconClassName?: string;
  /** Clear glass tint (0..1) when variant="liquid". */
  tint?: number;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      icon: Icon,
      rightIcon: RightIcon,
      inputSize = "md",
      variant = "outline",
      hasError = false,
      placeholder = "Search...",
      iconClassName,
      rightIconClassName,
      tint = 0.25,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isLiquid = variant === "liquid";

    const sizeStyles: Record<InputSize, string> = {
      sm: cn(
        "h-8 text-xs rounded-lg",
        Icon ? "pl-8" : "pl-1.5",
        RightIcon ? "pr-8" : "pr-2.5",
      ),
      md: cn(
        "h-10 text-sm rounded-xl md:h-11 md:text-base",
        Icon ? "pl-10 md:pl-11" : "pl-2",
        RightIcon ? "pr-10 md:pr-11" : "pr-3",
      ),
      lg: cn(
        "h-12 text-base rounded-2xl md:h-14 md:text-lg",
        Icon ? "pl-11 md:pl-13" : "pl-2.5",
        RightIcon ? "pr-11 md:pr-13" : "pr-4",
      ),
    };

    const iconSizeStyles: Record<InputSize, string> = {
      sm: "left-2.5 h-3.5 w-3.5",
      md: "left-3.5 h-4 w-4 md:left-4 md:h-5 md:w-5",
      lg: "left-4 h-5 w-5 md:left-5 md:h-6 md:w-6",
    };

    const rightIconSizeStyles: Record<InputSize, string> = {
      sm: "right-2.5 h-3.5 w-3.5",
      md: "right-3.5 h-4 w-4 md:right-4 md:h-5 md:w-5",
      lg: "right-4 h-5 w-5 md:right-5 md:h-6 md:w-6",
    };

    const variantStyles: Record<InputVariant, string> = {
      outline:
        "bg-canvas border border-border focus:ring-2 focus:ring-ring focus:border-ring/30",
      filled:
        "bg-subtle/60 border-2 border-transparent focus:bg-canvas focus:border-ring focus:ring-0",
      ghost:
        "bg-transparent border border-transparent hover:bg-subtle/40 focus:bg-canvas focus:border-border focus:ring-0",
      liquid:
        "bg-transparent border border-transparent rounded-full focus:border-transparent focus:ring-0",
    };

    return (
      <div
        data-glass-host={isLiquid ? "" : undefined}
        style={isLiquid ? { isolation: "isolate" } : undefined}
        className={cn(
          "relative flex w-full items-center group",
          isLiquid &&
            "overflow-hidden rounded-full transition-transform duration-150 motion-safe:hover:scale-[1.01]",
        )}
      >
        {isLiquid && (
          <GlassLayer
            material="clear"
            tint={tint}
            pull={false}
            swell={false}
            optics={{ cursorLight: true, shadow: 0.3 }}
          />
        )}

        {Icon && (
          <Icon
            className={cn(
              "absolute z-20 text-fg-subtle opacity-80 pointer-events-none select-none transition-colors",
              "group-focus-within:text-ring",
              iconSizeStyles[inputSize],
              disabled && "opacity-30",
              hasError &&
                "text-destructive opacity-100 group-focus-within:text-destructive",
              iconClassName,
            )}
          />
        )}

        <input
          {...props}
          ref={ref}
          type="text"
          disabled={disabled}
          placeholder={placeholder}
          className={cn(
            "relative z-10 w-full text-fg placeholder:text-fg-muted outline-none transition-all",
            "disabled:cursor-not-allowed disabled:opacity-40",
            sizeStyles[inputSize],
            variantStyles[variant],

            RightIcon && "pr-10 md:pr-11",

            hasError &&
              "border-destructive focus:ring-destructive/20 focus:border-destructive bg-destructive/5",

            className,
          )}
        />

        {RightIcon && (
          <RightIcon
            className={cn(
              "absolute z-20 text-fg-subtle opacity-80 pointer-events-none select-none transition-colors",
              "group-focus-within:text-ring",
              rightIconSizeStyles[inputSize],
              disabled && "opacity-30",
              rightIconClassName,
            )}
          />
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
