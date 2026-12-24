"use client";

import { cn } from "@/lib/cn";
import { GlassLayer } from "@/lib/liquid-glass/glass-layer";
import { WavyMergeGroup } from "@/motion/WavyMergeGroup";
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
      <WavyMergeGroup mergeDistance={24} className="relative w-full">
        <button
          ref={triggerRef}
          id={id}
          type="button"
          data-glass-host=""
          data-glass-merge-surface=""
          style={{ isolation: "isolate" }}
          onClick={() => setOpen((currentOpen) => !currentOpen)}
          onKeyDown={handleKeyDown}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={open ? listId : undefined}
          className={cn(
            "relative z-20 flex h-10 w-full items-center justify-between overflow-hidden px-3 text-sm font-medium text-fg transition-colors outline-none",
            "bg-surface border border-border rounded-radius shadow-sm hover:bg-subtle focus-ring-visible",
            pressAnimation && "motion-safe:transition-[scale,background-color] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.22,1.35,.45,1)] motion-safe:active:scale-x-[.97] motion-safe:active:scale-y-[.9] motion-safe:active:duration-75"
          )}
        >
          <GlassLayer
            material="clear"
            tint={0.35}
            pull={false}
            swell={true}
            optics={{ cursorLight: true, shadow: 0.3 }}
          />
          <span className="relative z-10 truncate">
            {options.find((option) => option.value === selected)?.label ?? selected ?? title}
          </span>
          <ChevronDown
            className={cn(
              "relative z-10 h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>

        {/* Floating Dropdown Panel Box */}
        <div
          role="listbox"
          ref={listRef}
          id={listId}
          aria-label={title}
          aria-hidden={!open}
          inert={!open}
          data-glass-host=""
          data-glass-merge-surface=""
          style={{ isolation: "isolate" }}
          onKeyDown={handleListKeyDown}
          className={cn(
            "absolute left-0 top-[calc(100%+var(--spacing-2))] z-[var(--z-dropdown)] w-full overflow-hidden",
            "bg-surface border border-border rounded-radius shadow-lg origin-top",
            "transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1.25,0.36,1)] motion-reduce:transition-none",
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0"
              : "pointer-events-none -translate-y-4 scale-y-75 scale-x-95 opacity-0 blur-[4px]"
          )}
        >
          <GlassLayer
            material="clear"
            tint={0.55}
            blur={12}
            pull={false}
            swell={false}
            disabled={!open}
            optics={{ cursorLight: false, shadow: 0.6 }}
          />
          <div className="relative z-10 flex max-h-60 flex-col gap-1 overflow-y-auto p-2 no-scrollbar">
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
        </div>
      </WavyMergeGroup>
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
