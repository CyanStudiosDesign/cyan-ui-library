"use client";

import {
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  ReactNode,
} from "react";
import { useAccordionItem } from "./AccordionItem";
import { cn } from "@/lib/cn";
import { Minus, Plus } from "lucide-react";

type AccordionIconRenderer = (state: { isOpen: boolean }) => ReactNode;

export type AccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  icon?: ReactNode | AccordionIconRenderer;
  openIcon?: ReactNode;
  closedIcon?: ReactNode;
  iconClassName?: string;
  hideIcon?: boolean;
};

export default function AccordionTrigger({
  children,
  className,
  icon,
  openIcon,
  closedIcon,
  iconClassName,
  hideIcon = false,
  onClick,
  onKeyDown,
  disabled,
  ...props
}: AccordionTriggerProps) {
  const { contentId, isOpen, level, toggleItem, triggerId } =
    useAccordionItem();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);

    if (!event.defaultPrevented && !disabled) {
      toggleItem();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);

    if (event.defaultPrevented) return;

    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "Home" &&
      event.key !== "End"
    ) {
      return;
    }

    event.preventDefault();

    const accordionRoot = event.currentTarget.closest("[data-accordion-root]");
    const triggers = Array.from(
      accordionRoot?.querySelectorAll<HTMLButtonElement>(
        `[data-accordion-trigger][data-accordion-level="${level}"]:not(:disabled)`
      ) ?? []
    ).filter(
      (trigger) => trigger.closest("[data-accordion-root]") === accordionRoot
    );

    if (triggers.length === 0) return;

    const currentIndex = triggers.indexOf(event.currentTarget);
    const nextIndex = (() => {
      if (event.key === "Home") return 0;
      if (event.key === "End") return triggers.length - 1;
      if (currentIndex === -1) return 0;
      if (event.key === "ArrowDown") return (currentIndex + 1) % triggers.length;
      return (currentIndex - 1 + triggers.length) % triggers.length;
    })();

    triggers[nextIndex]?.focus();
  }

  return (
    <button
      aria-controls={contentId}
      aria-expanded={isOpen}
      className={cn(
        "flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-ring-visible disabled:cursor-not-allowed disabled:text-fg-subtle",
        className
      )}
      data-accordion-level={level}
      data-accordion-trigger=""
      disabled={disabled}
      id={triggerId}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      type="button"
      {...props}
    >
      <span className="min-w-0">{children}</span>
      {!hideIcon && (
        <span
          aria-hidden="true"
          className={cn(
            "grid size-5 shrink-0 place-items-center text-current",
            iconClassName
          )}
        >
          {renderAccordionIcon({
            icon,
            openIcon,
            closedIcon,
            isOpen,
          })}
        </span>
      )}
    </button>
  );
}

function renderAccordionIcon({
  icon,
  openIcon,
  closedIcon,
  isOpen,
}: {
  icon?: ReactNode | AccordionIconRenderer;
  openIcon?: ReactNode;
  closedIcon?: ReactNode;
  isOpen: boolean;
}) {
  if (typeof icon === "function") {
    return icon({ isOpen });
  }

  if (icon) {
    return icon;
  }

  if (isOpen && openIcon) {
    return openIcon;
  }

  if (!isOpen && closedIcon) {
    return closedIcon;
  }

  return isOpen ? (
    <Minus className="size-4" strokeWidth={2} />
  ) : (
    <Plus className="size-4" strokeWidth={2} />
  );
}
