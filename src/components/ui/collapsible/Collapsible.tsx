"use client";

import React, { createContext, useContext, useLayoutEffect, useRef, useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

// ==========================================
// CONTEXT & HOOKS
// ==========================================
type CollapsibleContextType = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  wavy: boolean;
};

const CollapsibleContext = createContext<CollapsibleContextType | null>(null);

export function useCollapsible() {
  const ctx = useContext(CollapsibleContext);
  if (!ctx) {
    throw new Error("useCollapsible sub-components must be used inside a <Collapsible /> provider.");
  }
  return ctx;
}

// ==========================================
// ROOT COMPONENT: Collapsible
// ==========================================
export interface CollapsibleProps extends React.ComponentPropsWithRef<"div"> {
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  wavy?: boolean;
}

export const Collapsible = React.forwardRef<HTMLDivElement, CollapsibleProps>(
  (
    {
      children,
      className,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      wavy = true,
      ...props
    },
    ref
  ) => {
    const [localOpen, setLocalOpen] = useState(defaultOpen);

    const isControlled = controlledOpen !== undefined;
    const isOpen = isControlled ? !!controlledOpen : localOpen;

    const handleToggle = (value: boolean) => {
      if (!isControlled) {
        setLocalOpen(value);
      }
      onOpenChange?.(value);
    };

    return (
      <CollapsibleContext.Provider value={{ isOpen, setIsOpen: handleToggle, wavy }}>
        <div
          ref={ref}
          className={cn("w-full", className)}
          data-state={isOpen ? "open" : "closed"}
          {...props}
        >
          {children}
        </div>
      </CollapsibleContext.Provider>
    );
  }
);
Collapsible.displayName = "Collapsible";

// ==========================================
// SUB-COMPONENT: CollapsibleTrigger
// ==========================================
export type CollapsibleTriggerProps = React.ComponentPropsWithRef<"button">;

export const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, CollapsibleTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const { isOpen, setIsOpen } = useCollapsible();

    return (
      <button
        ref={ref}
        type="button"
        onClick={(e) => {
          setIsOpen(!isOpen);
          props.onClick?.(e);
        }}
        className={cn(
          "w-10 h-10 rounded-lg border border-border bg-canvas flex items-center justify-center hover:bg-surface/80 active:scale-95 transition focus-ring-visible cursor-pointer",
          className
        )}
        {...props}
      >
        {children || (
          <ChevronsUpDown
            className={cn(
              "h-4 w-4 text-fg-muted transition-transform duration-300",
              isOpen && "rotate-180"
            )}
          />
        )}
      </button>
    );
  }
);
CollapsibleTrigger.displayName = "CollapsibleTrigger";

// ==========================================
// SUB-COMPONENT: CollapsibleContent
// ==========================================
export interface CollapsibleContentProps extends React.ComponentPropsWithRef<"div"> {
  alwaysVisible?: boolean;
}

export const CollapsibleContent = React.forwardRef<HTMLDivElement, CollapsibleContentProps>(
  ({ children, className, alwaysVisible = false, style, ...props }, ref) => {
    const { isOpen, wavy } = useCollapsible();
    const reduced = useReducedMotion();
    const outerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);
    const springRef = useRef({ height: 0, speed: 0, initialized: false });

    useLayoutEffect(() => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const targetHeight = isOpen || alwaysVisible ? inner.scrollHeight : 0;
      const s = springRef.current;

      if (!s.initialized || reduced || !wavy) {
        s.height = targetHeight;
        s.speed = 0;
        s.initialized = true;
        outer.style.height = isOpen || alwaysVisible ? "auto" : "0px";
        outer.style.opacity = isOpen || alwaysVisible ? "1" : "0";
        return;
      }

      if (s.height === 0 && targetHeight > 0) {
        outer.style.height = "0px";
      } else if (outer.style.height === "auto") {
        s.height = inner.scrollHeight;
        outer.style.height = `${s.height}px`;
      }

      let frame = 0;
      let last = performance.now();

      const tick = (now: number) => {
        const elapsed = clamp((now - last) / 1000, 0, 0.05);
        const steps = Math.max(1, Math.ceil(elapsed / 0.006));
        last = now;
        const goal = isOpen || alwaysVisible ? inner.scrollHeight : 0;
        for (let i = 0; i < steps; i++) {
          const next = stepWavySpring(s.height, s.speed, goal, 17, 0.52, elapsed / steps);
          s.height = Math.max(0, next.value);
          s.speed = next.velocity;
        }
        outer.style.height = `${s.height}px`;
        outer.style.opacity = goal > 0 ? String(Math.min(1, s.height / Math.max(1, goal * 0.45))) : String(Math.max(0, s.height / Math.max(1, inner.scrollHeight * 0.5)));

        const settled = Math.abs(goal - s.height) < 0.5 && Math.abs(s.speed) < 1;
        if (!settled) {
          frame = requestAnimationFrame(tick);
        } else {
          s.height = goal;
          s.speed = 0;
          outer.style.height = goal > 0 ? "auto" : "0px";
          outer.style.opacity = goal > 0 ? "1" : "0";
        }
      };

      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }, [isOpen, alwaysVisible, wavy, reduced]);

    // If hard-unmounting is required and it's closed, bypass animations entirely
    if (!alwaysVisible && !isOpen && className?.includes("no-animation")) {
      return null;
    }

    return (
      <div
        ref={(node) => {
          outerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        data-state={isOpen ? "open" : "closed"}
        style={style}
        className={cn(
          "overflow-hidden",
          !wavy && "transition-[height,opacity] duration-300 ease-in-out",
          !isOpen && !alwaysVisible && "pointer-events-none",
          className
        )}
        {...props}
      >
        <div ref={innerRef} className="w-full">
          {children}
        </div>
      </div>
    );
  }
);
CollapsibleContent.displayName = "CollapsibleContent";
