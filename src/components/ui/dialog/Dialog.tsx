"use client";

import { Slot } from "@radix-ui/react-slot";
import { X } from "lucide-react";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  RefObject,
} from "react";

import { cn } from "@/lib/cn";
import { clamp, stepWavySpring, useReducedMotion } from "@/motion/wavy";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  contentId: string;
  titleId: string;
  descriptionId: string;
  titleMounted: boolean;
  descriptionMounted: boolean;
  setTitleMounted: (mounted: boolean) => void;
  setDescriptionMounted: (mounted: boolean) => void;
  triggerRef: RefObject<HTMLElement | null>;
};

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext(componentName: string) {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error(`${componentName} must be used within <Dialog>.`);
  }

  return context;
}

export type DialogProps = {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Dialog({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [titleMounted, setTitleMounted] = useState(false);
  const [descriptionMounted, setDescriptionMounted] = useState(false);
  const generatedId = useId();
  const triggerRef = useRef<HTMLElement>(null);
  const open = controlledOpen ?? uncontrolledOpen;

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (controlledOpen === undefined) {
        setUncontrolledOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    },
    [controlledOpen, onOpenChange],
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <DialogContext.Provider
      value={{
        open,
        setOpen,
        contentId: `${generatedId}-content`,
        titleId: `${generatedId}-title`,
        descriptionId: `${generatedId}-description`,
        titleMounted,
        descriptionMounted,
        setTitleMounted,
        setDescriptionMounted,
        triggerRef,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
}

export type DialogTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
};

export const DialogTrigger = forwardRef<HTMLButtonElement, DialogTriggerProps>(
  function DialogTrigger(
    { asChild = false, onClick, disabled, ...props },
    forwardedRef,
  ) {
    const { contentId, open, setOpen, triggerRef } =
      useDialogContext("DialogTrigger");
    const Component = asChild ? Slot : "button";

    return (
      <Component
        {...props}
        ref={(node: HTMLButtonElement | null) => {
          triggerRef.current = node;

          if (typeof forwardedRef === "function") {
            forwardedRef(node);
          } else if (forwardedRef) {
            forwardedRef.current = node;
          }
        }}
        type={asChild ? undefined : (props.type ?? "button")}
        aria-controls={contentId}
        aria-expanded={open}
        aria-haspopup="dialog"
        disabled={disabled}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (!event.defaultPrevented && !disabled) setOpen(true);
        }}
      />
    );
  },
);

export type DialogContentProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  overlayClassName?: string;
  showCloseButton?: boolean;
  closeOnEscape?: boolean;
  closeOnInteractOutside?: boolean;
};

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(
  function DialogContent(
    {
      children,
      className,
      overlayClassName,
      showCloseButton = true,
      closeOnEscape = true,
      closeOnInteractOutside = true,
      onKeyDown,
      ...props
    },
    forwardedRef,
  ) {
    const {
      open,
      setOpen,
      contentId,
      titleId,
      descriptionId,
      titleMounted,
      descriptionMounted,
      triggerRef,
    } = useDialogContext("DialogContent");
    const contentRef = useRef<HTMLDivElement>(null);
    const mounted = useSyncExternalStore(
      emptySubscribe,
      getClientSnapshot,
      getServerSnapshot,
    );
    const reduced = useReducedMotion();
    const [rendered, setRendered] = useState(open);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      if (open) {
        setRendered(true);
        const frame = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(frame);
      }
      setVisible(false);
      const timer = window.setTimeout(() => setRendered(false), reduced ? 0 : 200);
      return () => window.clearTimeout(timer);
    }, [open, reduced]);

    useEffect(() => {
      if (!rendered || !open || reduced) return;
      const el = contentRef.current;
      if (!el) return;

      let scale = 0.9;
      let scaleSpeed = 0;
      let y = 16;
      let ySpeed = 0;
      let last = performance.now();
      let frame = 0;

      const tick = (now: number) => {
        const elapsed = clamp((now - last) / 1000, 0, 0.05);
        const steps = Math.max(1, Math.ceil(elapsed / 0.006));
        last = now;
        for (let i = 0; i < steps; i++) {
          const s = stepWavySpring(scale, scaleSpeed, 1, 17, 0.46, elapsed / steps);
          const dy = stepWavySpring(y, ySpeed, 0, 17, 0.5, elapsed / steps);
          scale = s.value;
          scaleSpeed = s.velocity;
          y = dy.value;
          ySpeed = dy.velocity;
        }
        el.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
        const settled =
          Math.abs(1 - scale) < 0.002 &&
          Math.abs(y) < 0.25 &&
          Math.abs(scaleSpeed) < 0.02 &&
          Math.abs(ySpeed) < 0.5;
        if (!settled) {
          frame = requestAnimationFrame(tick);
        } else {
          el.style.transform = "translate3d(0, 0, 0) scale(1)";
        }
      };

      el.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
      frame = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frame);
    }, [rendered, open, reduced]);

    useEffect(() => {
      if (!open) return;

      const previouslyFocused = document.activeElement as HTMLElement | null;
      const trigger = triggerRef.current;
      const frame = window.requestAnimationFrame(() => {
        getFocusableElements(contentRef.current)[0]?.focus();

        if (!contentRef.current?.contains(document.activeElement)) {
          contentRef.current?.focus();
        }
      });

      return () => {
        window.cancelAnimationFrame(frame);
        const focusTarget = trigger ?? previouslyFocused;
        window.requestAnimationFrame(() => focusTarget?.focus());
      };
    }, [open, triggerRef]);

    if (!mounted || !rendered) return null;

    return createPortal(
      <div
        className={cn(
          "fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity duration-200",
          visible ? "opacity-100" : "opacity-0",
          overlayClassName,
        )}
        onMouseDown={(event) => {
          if (
            closeOnInteractOutside &&
            event.target === event.currentTarget
          ) {
            setOpen(false);
          }
        }}
      >
        <div
          {...props}
          ref={(node) => {
            contentRef.current = node;

            if (typeof forwardedRef === "function") {
              forwardedRef(node);
            } else if (forwardedRef) {
              forwardedRef.current = node;
            }
          }}
          id={contentId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleMounted ? titleId : undefined}
          aria-describedby={descriptionMounted ? descriptionId : undefined}
          tabIndex={-1}
          style={
            !open && !reduced
              ? { transform: "translate3d(0, 8px, 0) scale(0.95)" }
              : undefined
          }
          className={cn(
            "relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-radius border border-border bg-surface text-fg shadow-xl transition-opacity duration-200 will-change-transform",
            visible ? "opacity-100" : "opacity-0",
            className,
          )}
          onMouseDown={(event) => event.stopPropagation()}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;

            if (event.key === "Escape" && closeOnEscape) {
              event.preventDefault();
              setOpen(false);
              return;
            }

            if (event.key === "Tab") {
              trapFocus(event, contentRef.current);
            }
          }}
        >
          {children}

          {showCloseButton ? (
            <DialogClose
              aria-label="Close dialog"
              className="focus-ring-visible absolute right-4 top-4 inline-flex size-8 items-center justify-center rounded-radius text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
            >
              <X aria-hidden="true" className="size-4" />
            </DialogClose>
          ) : null}
        </div>
      </div>,
      document.body,
    );
  },
);

export type DialogCloseProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
};

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(
  function DialogClose(
    { asChild = false, onClick, disabled, ...props },
    forwardedRef,
  ) {
    const { setOpen } = useDialogContext("DialogClose");
    const Component = asChild ? Slot : "button";

    return (
      <Component
        {...props}
        ref={forwardedRef}
        type={asChild ? undefined : (props.type ?? "button")}
        disabled={disabled}
        onClick={(event: MouseEvent<HTMLButtonElement>) => {
          onClick?.(event);
          if (!event.defaultPrevented && !disabled) setOpen(false);
        }}
      />
    );
  },
);

export const DialogHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(function DialogHeader({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn("flex flex-col gap-2 px-6 pb-2 pt-6", className)}
      {...props}
    />
  );
});

export const DialogFooter = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(function DialogFooter({ className, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col-reverse gap-2 border-t border-border bg-subtle px-6 py-4 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
});

export const DialogTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(function DialogTitle({ className, ...props }, ref) {
  const { titleId, setTitleMounted } = useDialogContext("DialogTitle");

  useEffect(() => {
    setTitleMounted(true);
    return () => setTitleMounted(false);
  }, [setTitleMounted]);

  return (
    <h2
      ref={ref}
      id={titleId}
      className={cn("pr-10 text-lg font-semibold text-fg", className)}
      {...props}
    />
  );
});

export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(function DialogDescription({ className, ...props }, ref) {
  const { descriptionId, setDescriptionMounted } =
    useDialogContext("DialogDescription");

  useEffect(() => {
    setDescriptionMounted(true);
    return () => setDescriptionMounted(false);
  }, [setDescriptionMounted]);

  return (
    <p
      ref={ref}
      id={descriptionId}
      className={cn("text-sm leading-6 text-fg-muted", className)}
      {...props}
    />
  );
});

function getFocusableElements(container: HTMLElement | null) {
  if (!container) return [];

  return Array.from(
    container.querySelectorAll<HTMLElement>(
      [
        "a[href]",
        "button:not([disabled])",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        "[tabindex]:not([tabindex='-1'])",
      ].join(","),
    ),
  ).filter(
    (element) =>
      element.getAttribute("aria-hidden") !== "true" &&
      element.getClientRects().length > 0,
  );
}

function trapFocus(
  event: KeyboardEvent<HTMLDivElement>,
  container: HTMLElement | null,
) {
  const focusable = getFocusableElements(container);

  if (focusable.length === 0) {
    event.preventDefault();
    container?.focus();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function emptySubscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export default Dialog;
