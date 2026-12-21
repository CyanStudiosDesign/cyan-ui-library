"use client";

import { cn } from "@/lib/cn";
import { ChevronDown } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

export interface SelectProps {
  title: string;
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  pressAnimation?: boolean;
  id?: string;
}

export function Select({
  title,
  children,
  value,
  onValueChange,
  pressAnimation = true,
  id,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string>();
  const selected = value ?? internalValue;
  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef<"first" | "last" | null>(null);
  const listId = React.useId();
  const options = getSelectOptions(children);

  function updateValue(next: string) {
    if (value === undefined) setInternalValue(next);
    if (next !== selected) onValueChange?.(next);
  }

  function handleSelect(next: string) {
    updateValue(next);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const edge = event.key === "ArrowUp" ? "last" : "first";
      if (open) {
        focusOption(listRef.current, edge);
      } else {
        focusOnOpen.current = edge;
        setOpen(true);
      }
      return;
    }

    if (event.key.length !== 1 || event.key === " " || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    const typedKey = event.key.toLocaleLowerCase();
    const match = options.find((option) =>
      option.label.toLocaleLowerCase().startsWith(typedKey)
    );

    if (match) {
      event.preventDefault();
      updateValue(match.value);
      setOpen(true);
    }
  }

  function handleListKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    const items = getOptionElements(listRef.current);
    if (!items.length) return;
    const index = items.findIndex((item) => item === document.activeElement);
    const last = items.length - 1;
    let next: number;

    switch (event.key) {
      case "ArrowDown": next = Math.min(index + 1, last); break;
      case "ArrowUp": next = Math.max(index - 1, 0); break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }

    event.preventDefault();
    items[next]?.focus();
  }

  useEffect(() => {
    if (!open || !focusOnOpen.current) return;
    focusOption(listRef.current, focusOnOpen.current);
    focusOnOpen.current = null;
  }, [open]);

  useEffect(() => {
    function handleClickOutside(event: PointerEvent) {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", handleClickOutside);
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={selectRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className="relative flex w-full max-w-sm flex-col gap-2"
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
        onKeyDown={handleKeyDown}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? listId : undefined}
        className={cn(
          "flex h-10 w-full items-center justify-between px-3 text-sm font-medium text-fg transition-colors outline-none",
          "bg-surface border border-border rounded-radius shadow-sm hover:bg-subtle focus-ring-visible",
          pressAnimation && "motion-safe:transition-[scale,background-color] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.22,1.35,.45,1)] motion-safe:active:scale-x-[.97] motion-safe:active:scale-y-[.9] motion-safe:active:duration-75"
        )}
      >
        <span className="truncate">
          {options.find((option) => option.value === selected)?.label ?? selected ?? title}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      {/* Floating Dropdown Panel Box */}
      {open && (
        <div
          role="listbox"
          ref={listRef}
          id={listId}
          aria-label={title}
          onKeyDown={handleListKeyDown}
          className={cn(
            "absolute left-0 top-[calc(100%+var(--spacing-2))] w-full max-h-60 overflow-y-auto no-scrollbar z-[var(--z-dropdown)] flex flex-col gap-1",
            "bg-surface border border-border rounded-radius p-2 shadow-lg",
            "motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 duration-100 origin-top"
          )}
        >
          {React.Children.map(children, (child) => {
            if (!React.isValidElement<{ onSelect?: (value: string) => void; selectedValue?: string }>(child)) {
              return child;
            }

            return React.cloneElement(child, {
              onSelect: handleSelect,
              selectedValue: selected,
            });
          })}
        </div>
      )}
    </div>
  );
}

function getOptionElements(list: HTMLDivElement | null) {
  return Array.from(list?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? []);
}

function focusOption(list: HTMLDivElement | null, edge: "first" | "last") {
  const items = getOptionElements(list);
  const current = items.find((item) => item.getAttribute("aria-selected") === "true");
  (current ?? items[edge === "first" ? 0 : items.length - 1])?.focus();
}

function getSelectOptions(children: React.ReactNode): { value: string; label: string }[] {
  const options: { value: string; label: string }[] = [];

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ children?: React.ReactNode; value?: string }>(child)) return;

    const childContent = child.props.children;

    if (typeof childContent === "string") {
      options.push({ value: child.props.value ?? childContent, label: childContent });
      return;
    }

    options.push(...getSelectOptions(childContent));
  });

  return options;
}
