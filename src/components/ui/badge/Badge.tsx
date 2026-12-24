"use client";

import React from "react";
import { cn } from "@/lib/cn";
import { GlassLayer } from "@/lib/liquid-glass/glass-layer";

type BadgeVariant = "success" | "warning" | "error" | "info" | "neutral";
type BadgeSeverity = "solid" | "subtle" | "outline";
type BadgeSize = "sm" | "md" | "lg" | "xl";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: BadgeVariant;
  severity?: BadgeSeverity;
  size?: BadgeSize;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export default function Badge({
  children,
  variant = "neutral",
  severity = "subtle",
  size = "md",
  disabled = false,
  icon,
  iconPosition = "left",
  className,
  style,
  ...props
}: BadgeProps) {
  const variantStyles: Record<BadgeVariant, Record<BadgeSeverity, string>> = {
    neutral: {
      solid:
        "border-border-strong bg-[linear-gradient(135deg,var(--color-inverse),color-mix(in_srgb,var(--color-inverse)_82%,var(--color-canvas)))] text-fg-inverse shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_24%,transparent),0_0_18px_color-mix(in_srgb,var(--color-inverse)_28%,transparent)]",
      subtle:
        "border-border bg-[linear-gradient(135deg,var(--color-subtle),color-mix(in_srgb,var(--color-subtle)_60%,var(--color-canvas)))] text-fg-muted shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_24%,transparent),0_0_14px_color-mix(in_srgb,var(--color-border)_55%,transparent)]",
      outline:
        "border-border bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-border)_18%,var(--color-canvas)),var(--color-canvas))] text-fg shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_20%,transparent),0_0_14px_color-mix(in_srgb,var(--color-border)_55%,transparent)]",
    },
    info: {
      solid:
        "border-info bg-[linear-gradient(135deg,var(--color-info),color-mix(in_srgb,var(--color-info)_72%,var(--color-canvas)))] text-fg-inverse shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_28%,transparent),0_0_18px_color-mix(in_srgb,var(--color-info)_32%,transparent)]",
      subtle:
        "border-info/50 bg-[linear-gradient(135deg,var(--color-info-subtle),color-mix(in_srgb,var(--color-info)_16%,var(--color-canvas)))] text-info-strong shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_24%,transparent),0_0_16px_color-mix(in_srgb,var(--color-info)_28%,transparent)]",
      outline:
        "border-info/70 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-info)_12%,var(--color-canvas)),var(--color-canvas))] text-info shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_20%,transparent),0_0_16px_color-mix(in_srgb,var(--color-info)_26%,transparent)]",
    },
    success: {
      solid:
        "border-success bg-[linear-gradient(135deg,var(--color-success),color-mix(in_srgb,var(--color-success)_72%,var(--color-canvas)))] text-fg-inverse shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_28%,transparent),0_0_18px_color-mix(in_srgb,var(--color-success)_32%,transparent)]",
      subtle:
        "border-success/50 bg-[linear-gradient(135deg,var(--color-success-subtle),color-mix(in_srgb,var(--color-success)_16%,var(--color-canvas)))] text-success-strong shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_24%,transparent),0_0_16px_color-mix(in_srgb,var(--color-success)_28%,transparent)]",
      outline:
        "border-success/70 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-success)_12%,var(--color-canvas)),var(--color-canvas))] text-success shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_20%,transparent),0_0_16px_color-mix(in_srgb,var(--color-success)_26%,transparent)]",
    },
    warning: {
      solid:
        "border-warning bg-[linear-gradient(135deg,var(--color-warning),color-mix(in_srgb,var(--color-warning)_72%,var(--color-canvas)))] text-fg-inverse shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_28%,transparent),0_0_18px_color-mix(in_srgb,var(--color-warning)_32%,transparent)]",
      subtle:
        "border-warning/50 bg-[linear-gradient(135deg,var(--color-warning-subtle),color-mix(in_srgb,var(--color-warning)_18%,var(--color-canvas)))] text-warning-strong shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_24%,transparent),0_0_16px_color-mix(in_srgb,var(--color-warning)_30%,transparent)]",
      outline:
        "border-warning/70 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-warning)_14%,var(--color-canvas)),var(--color-canvas))] text-warning shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_20%,transparent),0_0_16px_color-mix(in_srgb,var(--color-warning)_28%,transparent)]",
    },
    error: {
      solid:
        "border-danger bg-[linear-gradient(135deg,var(--color-danger),color-mix(in_srgb,var(--color-danger)_72%,var(--color-canvas)))] text-fg-inverse shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_28%,transparent),0_0_18px_color-mix(in_srgb,var(--color-danger)_32%,transparent)]",
      subtle:
        "border-danger/50 bg-[linear-gradient(135deg,var(--color-danger-subtle),color-mix(in_srgb,var(--color-danger)_16%,var(--color-canvas)))] text-danger-strong shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_24%,transparent),0_0_16px_color-mix(in_srgb,var(--color-danger)_28%,transparent)]",
      outline:
        "border-danger/70 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-danger)_12%,var(--color-canvas)),var(--color-canvas))] text-danger shadow-[inset_0_1px_0_color-mix(in_srgb,var(--color-fg-inverse)_20%,transparent),0_0_16px_color-mix(in_srgb,var(--color-danger)_26%,transparent)]",
    },
  };

  const sizeStyles: Record<BadgeSize, string> = {
    sm: "gap-1 px-2 py-1 text-xs",
    md: "gap-2 px-3 py-2 text-sm",
    lg: "gap-2 px-4 py-3 text-base",
    xl: "gap-3 px-6 py-4 text-lg",
  };

  const disabledStyles =
    "border-border-disabled bg-disabled text-fg-subtle pointer-events-none select-none shadow-none";

  return (
    <span
      {...props}
      data-glass-host=""
      style={{ isolation: "isolate", ...style }}
      className={cn(
        "relative inline-flex items-center rounded-full border font-medium leading-none select-none transition-colors",
        sizeStyles[size],
        disabled ? disabledStyles : variantStyles[variant][severity],
        className
      )}
    >
      <GlassLayer
        material={severity === "solid" ? "tinted" : "clear"}
        tint={severity === "solid" ? undefined : severity === "subtle" ? 0.25 : 0.08}
        swell={false}
        pull={false}
        disabled={disabled}
        optics={{
          cursorLight: false,
          shadow: 0.25,
          ...(severity === "outline" ? { borderAlpha: 0.55 } : {}),
        }}
      />

      {icon && iconPosition === "left" && (
        <span className="relative z-10 inline-flex shrink-0 items-center justify-center text-current">
          {icon}
        </span>
      )}

      <span className="relative z-10 leading-none">{children}</span>

      {icon && iconPosition === "right" && (
        <span className="relative z-10 inline-flex shrink-0 items-center justify-center text-current">
          {icon}
        </span>
      )}
    </span>
  );
}
