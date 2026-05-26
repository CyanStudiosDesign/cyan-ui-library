"use client";

import { ChevronDown } from "lucide-react";

import React, { useState, useRef, useEffect } from "react";

interface SelectProps {
  title: string;
  children: React.ReactNode;
}

export function Select({ title, children }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(title);
  const selectRef = useRef<HTMLDivElement>(null);

  function handleSelect(value: string) {
    setSelected(value);
    setOpen(false);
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
    <div
      ref={selectRef}
      className=" relative flex w-full max-w-sm flex-col gap-2"
    >
      <button
        onClick={() => setOpen(!open)}
        className="
          focus-ring-visible
          flex h-10 w-full items-center justify-between
          rounded-[var(--radius-md)]
          border border-[var(--color-border)]
          bg-[var(--color-surface)]
          px-[var(--spacing-4)]
          text-[var(--text-sm)]
          font-[var(--font-medium)]
          text-[var(--color-fg)]
          shadow-[var(--shadow-sm)]
          transition-all
          duration-[var(--duration-fast)]
          ease-[var(--ease-out)]
          hover:bg-[var(--color-subtle)]
           min-h-[44px]
        "
      >
        <span className="truncate">{selected}</span>

        <ChevronDown
          size={18}
          className={`
             flex-shrink-0
            text-[var(--color-fg-muted)]
            transition-transform
            duration-[var(--duration-base)]
            ${open ? "rotate-180" : ""}
          `}
        />
      </button>

      {open && (
        <div
          className="
            absolute top-full mt-2 z-[var(--z-dropdown)]
            w-full   max-h-60 overflow-auto
            rounded-[var(--radius-md)]
            border border-[var(--color-border)]
            bg-[var(--color-surface)]
            shadow-[var(--shadow-md)]
          "
        >
          {React.Children.map(children, (child: any) => {
            return React.cloneElement(child, {
              onSelect: handleSelect,
            });
          })}
        </div>
      )}
    </div>
  );
}
