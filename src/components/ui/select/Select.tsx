"use client";

import { cn } from "@/lib/cn";
import { ChevronDown } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

export interface SelectProps {
  title: string;
  children: React.ReactNode;
}

export function Select({ title, children }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(title);
  const selectRef = useRef<HTMLDivElement>(null);
  const options = getSelectOptions(children);

  function handleSelect(value: string) {
    setSelected(value);
    setOpen(false);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((currentOpen) => !currentOpen);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      return;
    }

    if (event.key.length !== 1 || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    const typedKey = event.key.toLocaleLowerCase();
    const match = options.find((option) =>
      option.toLocaleLowerCase().startsWith(typedKey)
    );

    if (match) {
      event.preventDefault();
      setSelected(match);
      setOpen(true);
    }
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={selectRef} className="relative flex w-full max-w-sm flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        onKeyDown={handleKeyDown}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={cn(
          "flex h-10 w-full items-center justify-between px-3 text-sm font-medium text-fg transition-all outline-none",
          "bg-surface border border-border rounded-radius shadow-sm hover:bg-subtle focus-ring-visible"
        )}
      >
        <span className="truncate">{selected}</span>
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
          className={cn(
            "absolute left-0 top-[calc(100%+var(--spacing-2))] w-full max-h-60 overflow-y-auto no-scrollbar z-[var(--z-dropdown)] flex flex-col gap-1",
            "bg-surface border border-border rounded-radius p-2 shadow-lg",
            "animate-in fade-in zoom-in-95 duration-100 origin-top"
          )}
        >
          {React.Children.map(children, (child) => {
            if (!React.isValidElement<{ onSelect?: (value: string) => void }>(child)) {
              return child;
            }

            return React.cloneElement(child, {
              onSelect: handleSelect,
            });
          })}
        </div>
      )}
    </div>
  );
}

function getSelectOptions(children: React.ReactNode): string[] {
  const options: string[] = [];

  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return;

    const childContent = child.props.children;

    if (typeof childContent === "string") {
      options.push(childContent);
      return;
    }

    options.push(...getSelectOptions(childContent));
  });

  return options;
}
