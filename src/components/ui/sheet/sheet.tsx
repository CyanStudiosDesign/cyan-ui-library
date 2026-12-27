"use client";

import React, { useState, createContext, useContext, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export type SheetSide = "top" | "bottom" | "left" | "right";

interface SheetContextProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  side: SheetSide;
  wavy: boolean;
}

const SheetContext = createContext<SheetContextProps | undefined>(undefined);

function useSheetContext() {
  const context = useContext(SheetContext);
  if (!context) {
    throw new Error("Sheet sub-components must be rendered within a <Sheet /> provider");
  }
  return context;
}

const sideStyles: Record<SheetSide, { structural: string; openState: string; closedState: string }> = {
  right: {
    structural: "top-0 right-0 h-full w-full sm:w-96 border-l",
    openState: "translate-x-0",
    closedState: "translate-x-full",
  },
  left: {
    structural: "top-0 left-0 h-full w-full sm:w-96 border-r",
    openState: "translate-x-0",
    closedState: "-translate-x-full",
  },
  top: {
    structural: "top-0 left-0 w-full h-auto max-h-[80vh] border-b",
    openState: "translate-y-0",
    closedState: "-translate-y-full",
  },
  bottom: {
    structural: "bottom-0 left-0 w-full h-auto max-h-[80vh] border-t",
    openState: "translate-y-0",
    closedState: "translate-y-full",
  },
};

/* ==========================================================================
   Root Sheet Provider Component
   ========================================================================== */
export type SheetProps = {
  children: React.ReactNode;
  side?: SheetSide;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  wavy?: boolean;
};

export const Sheet = ({ children, side = "right", open: controlledOpen, onOpenChange, wavy = true }: SheetProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;

  function setOpen(next: boolean) {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  return (
    <SheetContext.Provider value={{ open, setOpen, side, wavy }}>
      <div>{children}</div>
    </SheetContext.Provider>
  );
};

/* ==========================================================================
   SheetTrigger Component
   ========================================================================== */
export interface SheetTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const SheetTrigger = ({ children, className, onClick, ...props }: SheetTriggerProps) => {
  const { open, setOpen } = useSheetContext();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) setOpen(true);
      }}
      className={cn("bg-primary text-fg-inverse px-4 py-2 rounded-md", className)}
      {...props}
    >
      {children}
    </button>
  );
};

/* ==========================================================================
   SheetContent Component
   ========================================================================== */
export interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const subscribe = () => () => {};

export const SheetContent = ({ children, className, onKeyDown, ...props }: SheetContentProps) => {
  const { open, setOpen, side, wavy } = useSheetContext();
  const currentSide = sideStyles[side];
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open || !mounted) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [open, mounted]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-[calc(var(--z-modal)_-_1)] bg-overlay transition-opacity duration-200 motion-reduce:transition-none",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      />

      <div
        ref={panel}
        role="dialog"
        aria-label={props["aria-labelledby"] ? undefined : "Sheet"}
        aria-modal={open || undefined}
        aria-hidden={!open}
        inert={!open}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
          } else if (event.key === "Tab") {
            const focusable = [...(panel.current?.querySelectorAll<HTMLElement>(
              'a[href], button, input, select, textarea, [tabindex]',
            ) ?? [])].filter((element) => element.tabIndex >= 0
              && !element.matches(":disabled")
              && !element.closest("[inert]")
              && element.getClientRects().length > 0);
            const first = focusable[0];
            const last = focusable.at(-1);
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first?.focus();
            }
          }
        }}
        className={cn(
          "fixed z-[var(--z-modal)] bg-surface border-border shadow-md p-4 transition-transform flex flex-col motion-reduce:transition-none",
          currentSide.structural,
          open ? currentSide.openState : currentSide.closedState,
          open
            ? wavy
              ? "duration-[420ms] ease-[linear(0,.42_16%,.83_33%,1.035_56%,.99_78%,1)]"
              : "duration-300 ease-out"
            : "duration-[210ms] ease-in",
          className
        )}
        {...props}
      >
        <button
          ref={closeButton}
          type="button"
          aria-label="Close sheet"
          onClick={() => setOpen(false)}
          className="focus-ring-visible ml-auto grid size-9 shrink-0 place-items-center rounded-radius text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
        >
          <X size={20} />
        </button>

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </>,
    document.body,
  );
};

/* ==========================================================================
   SheetHeader Component
   ========================================================================== */
export interface SheetHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const SheetHeader = ({ children, className, ...props }: SheetHeaderProps) => {
  return (
    <div className={cn("flex flex-col gap-1 text-left mb-4", className)} {...props}>
      {children}
    </div>
  );
};

/* ==========================================================================
   SheetTitle Component
   ========================================================================== */
export interface SheetTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const SheetTitle = ({ children, className, ...props }: SheetTitleProps) => {
  return (
    <h3 className={cn("text-lg font-semibold text-fg leading-none tracking-tight", className)} {...props}>
      {children}
    </h3>
  );
};

/* ==========================================================================
   SheetDescription Component
   ========================================================================== */
export interface SheetDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

export const SheetDescription = ({ children, className, ...props }: SheetDescriptionProps) => {
  return (
    <p className={cn("text-sm text-fg-muted", className)} {...props}>
      {children}
    </p>
  );
};

/* ==========================================================================
   SheetFooter Component
   ========================================================================== */
export interface SheetFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const SheetFooter = ({ children, className, ...props }: SheetFooterProps) => {
  return (
    <div className={cn("mt-auto pt-4 flex flex-col sm:flex-row sm:justify-end gap-2", className)} {...props}>
      {children}
    </div>
  );
};
