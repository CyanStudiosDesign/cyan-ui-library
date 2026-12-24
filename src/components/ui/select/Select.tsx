"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/cn";
import { DEFAULT_GLASS_TINT } from "@/lib/glass-optics";
import { GlassLayer } from "@/lib/liquid-glass/glass-layer";
import { useLiquidPopup } from "@/lib/liquid-popup";
import { clamp } from "@/motion/wavy";
import { ChevronDown } from "lucide-react";

export interface SelectProps {
  title: string;
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  pressAnimation?: boolean;
  id?: string;
  /** Liquid neck-and-snap motion. */
  effect?: boolean;
  /** Set false for no glass anywhere. */
  glass?: boolean;
  /** Set false for a solid list while keeping the glass trigger. */
  menuGlass?: boolean;
  material?: "clear" | "tinted";
  tint?: number;
  frost?: number;
  color?: string;
}

export type SelectGroupProps = {
  title: string;
  children: React.ReactNode;
  showDivider?: boolean;
};

export type SelectItemProps = {
  children: React.ReactNode;
  value?: string;
};

const SelectContext = createContext<
  { selected?: string; onSelect: (value: string) => void } | undefined
>(undefined);

const useSelect = () => {
  const context = useContext(SelectContext);
  if (!context) throw new Error("SelectItem must be used within a <Select />");
  return context;
};

export function Select({
  title,
  children,
  value,
  onValueChange,
  pressAnimation = true,
  id,
  effect = true,
  glass = true,
  menuGlass = true,
  material = "clear",
  tint = 0.55,
  frost = 0.4,
  color,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string>();
  const selected = value ?? internalValue;
  const selectRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const focusOnOpen = useRef<"first" | "last" | null>(null);
  const listId = React.useId();
  const options = getSelectOptions(children);
  const {
    surfaceRef: listRef,
    fillRef,
    rimRef,
    bodyRef,
  } = useLiquidPopup({
    open,
    side: "bottom",
    effect,
  });

  // One static material for the moving liquid and the resting list.
  const blur = `blur(${Math.max(8, clamp(frost) * 24)}px) saturate(1.35)`;
  const look: React.CSSProperties =
    glass && menuGlass
      ? {
          backgroundColor:
            material === "tinted"
              ? color || DEFAULT_GLASS_TINT
              : `color-mix(in srgb, ${
                  color || "var(--color-surface)"
                } ${Math.round(clamp(tint) * 100)}%, transparent)`,
          backdropFilter: blur,
          WebkitBackdropFilter: blur,
        }
      : { backgroundColor: "var(--color-surface)" };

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

    if (
      event.key.length !== 1 ||
      event.key === " " ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey
    ) {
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
      case "ArrowDown":
        next = Math.min(index + 1, last);
        break;
      case "ArrowUp":
        next = Math.max(index - 1, 0);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    items[next]?.focus();
  }

  useEffect(() => {
    if (!open || !focusOnOpen.current) return;
    focusOption(listRef.current, focusOnOpen.current);
    focusOnOpen.current = null;
  }, [open, listRef]);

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
    return () =>
      document.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  return (
    <SelectContext.Provider value={{ selected, onSelect: handleSelect }}>
      <div
        ref={selectRef}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setOpen(false);
        }}
        className="relative flex w-full max-w-sm flex-col gap-2"
      >
        <div className="relative w-full">
          {/* The trigger stays first: the liquid grows out of it. */}
          <button
            ref={triggerRef}
            id={id}
            type="button"
            data-glass-host={glass ? "" : undefined}
            style={{ isolation: "isolate" }}
            onClick={() => setOpen((currentOpen) => !currentOpen)}
            onKeyDown={handleKeyDown}
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-controls={open ? listId : undefined}
            className={cn(
              "relative z-20 flex h-10 w-full items-center justify-between overflow-hidden px-3 text-sm font-medium text-fg transition-colors outline-none",
              "bg-surface border border-border rounded-radius shadow-sm hover:bg-subtle focus-ring-visible",
              pressAnimation &&
                "motion-safe:transition-[scale,background-color] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.22,1.35,.45,1)] motion-safe:active:scale-x-[.97] motion-safe:active:scale-y-[.9] motion-safe:active:duration-75"
            )}
          >
            {glass && (
              <GlassLayer
                material="clear"
                tint={0.35}
                pull={false}
                swell={true}
                optics={{ cursorLight: true, shadow: 0.3 }}
              />
            )}
            <span className="relative z-10 truncate">
              {options.find((option) => option.value === selected)?.label ??
                selected ??
                title}
            </span>
            <ChevronDown
              className={cn(
                "relative z-10 h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
                open && "rotate-180"
              )}
            />
          </button>

          <div
            ref={bodyRef}
            aria-hidden="true"
            style={look}
            className="pointer-events-none absolute z-[var(--z-dropdown)] hidden"
          />

          <div
            role="listbox"
            ref={listRef}
            id={listId}
            aria-label={title}
            aria-hidden={!open}
            inert={!open}
            style={{ visibility: "hidden", isolation: "isolate" }}
            onKeyDown={handleListKeyDown}
            className={cn(
              "absolute left-0 top-0 z-[var(--z-dropdown)] w-full rounded-radius",
              !open && "pointer-events-none"
            )}
          >
            <div
              ref={fillRef}
              aria-hidden="true"
              style={look}
              className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
            />
            <div
              ref={rimRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] border border-border shadow-lg"
            />
            <div className="relative flex max-h-60 flex-col gap-1 overflow-y-auto p-2 no-scrollbar">
              {children}
            </div>
          </div>
        </div>
      </div>
    </SelectContext.Provider>
  );
}

export function SelectGroup({
  title,
  children,
  showDivider = false,
}: SelectGroupProps) {
  return (
    <div role="group" aria-label={title} className="flex flex-col py-1">
      <p
        data-emerge-item=""
        className="px-1.5 pb-1.5 pt-1 text-xs font-semibold tracking-wider text-fg-muted uppercase"
      >
        {title}
      </p>
      <div className="flex flex-col gap-1">{children}</div>
      {showDivider && <hr className="-mx-2 my-1 border-t border-border/80" />}
    </div>
  );
}

export function SelectItem({ children, value }: SelectItemProps) {
  const { selected, onSelect } = useSelect();
  const optionValue =
    value ?? (typeof children === "string" ? children : undefined);
  return (
    <button
      type="button"
      role="option"
      aria-selected={optionValue !== undefined && optionValue === selected}
      tabIndex={-1}
      onClick={() => {
        if (optionValue !== undefined) onSelect(optionValue);
      }}
      className={cn(
        "flex w-full shrink-0 items-center rounded-radius px-2 py-1.5 text-left text-sm text-fg transition-colors outline-none",
        "hover:bg-subtle focus:bg-subtle focus-ring-visible"
      )}
    >
      <span className="truncate">{children}</span>
    </button>
  );
}

function getOptionElements(list: HTMLDivElement | null) {
  return Array.from(
    list?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? []
  );
}

function focusOption(list: HTMLDivElement | null, edge: "first" | "last") {
  const items = getOptionElements(list);
  const current = items.find(
    (item) => item.getAttribute("aria-selected") === "true"
  );
  (current ?? items[edge === "first" ? 0 : items.length - 1])?.focus();
}

function getSelectOptions(
  children: React.ReactNode
): { value: string; label: string }[] {
  const options: { value: string; label: string }[] = [];

  React.Children.forEach(children, (child) => {
    if (
      !React.isValidElement<{ children?: React.ReactNode; value?: string }>(
        child
      )
    )
      return;

    const childContent = child.props.children;

    if (typeof childContent === "string") {
      options.push({
        value: child.props.value ?? childContent,
        label: childContent,
      });
      return;
    }

    options.push(...getSelectOptions(childContent));
  });

  return options;
}
