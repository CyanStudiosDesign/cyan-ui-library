"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { useWavyMotion, useReducedMotion } from "@/motion/wavy";
import { cn } from "@/lib/cn";
import { useComponentSound, type SoundProfile } from "@/lib/sound-engine";

type ButtonVariant = "primary"| "outline"| "ghost"| "subtle"| "danger"| "link"| "info"| "success"| "warning";

type ButtonSize = "sm" | "md" | "lg" | "icon";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Adds the shared spring for hover, press, and pull. */
  wavy?: boolean;
  /** Sound character preset ("hush" | "wave" | "flux" | "none"). */
  sound?: SoundProfile;
  /** Sound volume multiplier (0..1). Set to 0 to mute this button. */
  volume?: number;
};

const variants: Record<ButtonVariant, string> = {
  primary:"bg-primary text-fg-inverse hover:bg-primary-hover border border-primary",
  outline: "bg-canvas text-fg border border-border hover:bg-subtle",
  ghost: "bg-transparent text-fg hover:bg-subtle border border-transparent",
  subtle:"border border-border bg-subtle text-fg hover:border-primary hover:bg-surface hover:text-primary hover:shadow-sm active:scale-[0.98]",
  danger:"border border-danger bg-danger-subtle text-danger-strong hover:bg-danger hover:text-fg-inverse hover:border-danger hover:shadow-sm active:scale-[0.98]",
  link: "bg-transparent text-primary border border-transparent underline-offset-4 hover:underline px-0",
  info: "border border-info bg-info-subtle text-info-strong hover:bg-info hover:text-fg-inverse hover:shadow-sm active:scale-[0.98]",
  success:"border border-success bg-success-subtle text-success-strong hover:bg-success hover:text-fg-inverse hover:shadow-sm active:scale-[0.98]",
  warning:"border border-warning bg-warning-subtle text-warning-strong hover:bg-warning hover:text-fg-inverse hover:shadow-sm active:scale-[0.98]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
  icon: "size-10 p-0",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  disabled,
  wavy = false,
  sound = "hush",
  volume = 0.2,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onClick,
  ...props
}: ButtonProps) {
  const button = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion(wavy);
  const enabled = wavy && !disabled && !reduced &&
    props["aria-disabled"] !== true && props["aria-disabled"] !== "true";
  const motion = useWavyMotion(button, { enabled, pull: enabled });
  const { press } = useComponentSound({ sound, volume });

  return (
    <button
      ref={button}
      disabled={disabled}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (!event.defaultPrevented) motion.enter(event);
      }}
      onPointerLeave={(event) => {
        motion.leave();
        onPointerLeave?.(event);
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!event.defaultPrevented) motion.down(event);
      }}
      onPointerMove={(event) => {
        motion.move(event);
        onPointerMove?.(event);
      }}
      onPointerUp={(event) => {
        motion.release(event);
        onPointerUp?.(event);
      }}
      onPointerCancel={(event) => {
        motion.leave();
        motion.release(event);
        onPointerCancel?.(event);
      }}
      onLostPointerCapture={(event) => {
        motion.release(event);
        onLostPointerCapture?.(event);
      }}
      onClick={(event) => {
        const dragged = motion.consumeDrag();
        if (event.detail !== 0 && dragged) {
          event.preventDefault();
          return;
        }
        press();
        onClick?.(event);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-radius font-medium leading-tight transition-colors duration-base focus-ring-visible disabled:cursor-not-allowed disabled:bg-disabled disabled:text-fg-subtle disabled:border-border-disabled",
        variants[variant],
        sizes[size],
        wavy && "active:scale-100 [transform:var(--wavy-transform,none)]",
        enabled && "touch-none",
        className,
      )}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
