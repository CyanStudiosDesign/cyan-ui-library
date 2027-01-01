"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Check, ChevronDown } from "lucide-react";
import { Transition } from "@/lib/animate";
import { cn } from "@/lib/cn";
import { useLiquidEmerge } from "@/lib/liquid-emerge";
import { playSound } from "@/lib/sound-engine";
import styles from "./Picker.module.css";

export interface PickerItem {
  id: string;
  name: string;
  role?: string;
  avatar?: string | ReactNode;
  /** Optional [innerColor, outerColor] gradient pair for orb avatars. */
  gradient?: readonly [string, string];
  disabled?: boolean;
}

export interface PickerProps {
  /** Selectable items rendered in the dropdown list. */
  items?: PickerItem[];
  /** Controlled selected item IDs. */
  value?: string[];
  /** Initial selected item IDs when uncontrolled. */
  defaultValue?: string[];
  /** Called when selection changes. */
  onValueChange?: (value: string[]) => void;
  /** Alias for onValueChange. */
  onChange?: (value: string[]) => void;
  /** Allow selecting multiple items (default true). */
  multiple?: boolean;
  /** Pixel overlap between stacked avatars in the trigger pill (default 10). */
  overlap?: number;
  /** Maximum number of avatars shown in the trigger before showing +N (default 4). */
  maxAvatars?: number;
  /** Avatar diameter in pixels inside the trigger pill (default 28). */
  avatarSize?: number;
  /** Sound volume for open/close/select interactions in 0..1 (default 0.6). */
  volume?: number;
  /** Placeholder text when no items are selected. */
  placeholder?: string;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  /** Called when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Horizontal alignment of the dropdown panel ("start" | "center" | "end" | "left" | "right"). */
  align?: "start" | "center" | "end" | "left" | "right";
  /** Vertical placement of the dropdown panel. */
  side?: "bottom" | "top";
  /** Disables the picker trigger and interactions. */
  disabled?: boolean;
  /** Accessible label for the trigger button. */
  ariaLabel?: string;
  className?: string;
  triggerClassName?: string;
  panelClassName?: string;
}

const DEFAULT_GRADIENTS: readonly (readonly [string, string])[] = [
  ["#ff5e7e", "#ffd1a6"],
  ["#c04dff", "#ffb87a"],
  ["#3f6bff", "#7ae5ff"],
  ["#1fb6a6", "#c6f57a"],
];

export const DEFAULT_PICKER_ITEMS: PickerItem[] = [
  {
    id: "adam-marsh",
    name: "Adam Marsh",
    role: "Design",
    gradient: ["#c04dff", "#ffb87a"],
  },
  {
    id: "priya-raman",
    name: "Priya Raman",
    role: "Research",
    gradient: ["#3f6bff", "#7ae5ff"],
  },
  {
    id: "nora-wilder",
    name: "Nora Wilder",
    role: "Engineering",
    gradient: ["#1fb6a6", "#c6f57a"],
  },
  {
    id: "marco-bellini",
    name: "Marco Bellini",
    role: "Product",
    gradient: ["#ff5e7e", "#ffd1a6"],
  },
];

function PickerAvatar({
  item,
  index,
  size,
  className,
}: {
  item: PickerItem;
  index: number;
  size: number;
  className?: string;
}) {
  const [inner, outer] =
    item.gradient ?? DEFAULT_GRADIENTS[index % DEFAULT_GRADIENTS.length];

  if (typeof item.avatar === "string") {
    return (
      <img
        src={item.avatar}
        alt={item.name}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={cn("rounded-full object-cover shrink-0", className)}
      />
    );
  }

  if (item.avatar) {
    return (
      <span
        style={{ width: size, height: size }}
        className={cn(
          "inline-flex items-center justify-center rounded-full overflow-hidden shrink-0",
          className,
        )}
      >
        {item.avatar}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 48% 48%, ${inner} 0%, ${outer} 100%)`,
      }}
      className={cn("inline-block rounded-full shrink-0", className)}
    />
  );
}

export function Picker({
  items = DEFAULT_PICKER_ITEMS,
  value,
  defaultValue,
  onValueChange,
  onChange,
  multiple = true,
  overlap = 10,
  maxAvatars = 4,
  avatarSize = 28,
  volume = 0.6,
  placeholder = "Select people",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  align = "start",
  side = "bottom",
  disabled = false,
  ariaLabel = "Team picker",
  className,
  triggerClassName,
  panelClassName,
}: PickerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();

  const initialSelected = useMemo(() => {
    if (defaultValue !== undefined) return defaultValue;
    if (items === DEFAULT_PICKER_ITEMS) {
      return ["marco-bellini", "adam-marsh", "priya-raman"];
    }
    return [];
  }, [defaultValue, items]);

  const [internalSelected, setInternalSelected] =
    useState<string[]>(initialSelected);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const selectedIds = value ?? internalSelected;
  const isOpen = controlledOpen ?? internalOpen;

  const setOpenState = useCallback(
    (nextOpen: boolean, playAudio = true) => {
      if (disabled && nextOpen) return;
      if (nextOpen === isOpen) return;

      if (controlledOpen === undefined) {
        setInternalOpen(nextOpen);
      }
      onOpenChange?.(nextOpen);

      if (playAudio) {
        playSound(nextOpen ? "open" : "close", { volume });
      }
    },
    [controlledOpen, disabled, isOpen, onOpenChange, volume],
  );

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpenState(false);
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenState(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setOpenState]);

  const selectedItems = useMemo(() => {
    const map = new Map(items.map((item) => [item.id, item]));
    return selectedIds
      .map((id) => map.get(id))
      .filter((item): item is PickerItem => Boolean(item));
  }, [items, selectedIds]);

  const visibleAvatars = useMemo(
    () => selectedItems.slice(0, Math.max(1, maxAvatars)),
    [selectedItems, maxAvatars],
  );
  const overflowCount = Math.max(0, selectedItems.length - visibleAvatars.length);
  const clampedOverlap = Math.max(0, Math.min(avatarSize - 4, overlap));

  // Track slots in click-sequence order so newly added avatars smoothly expand
  // the trigger to the right and removed avatars smoothly collapse.
  const [slots, setSlots] = useState<
    Array<{
      item: PickerItem;
      active: boolean;
      expanded: boolean;
      skipIntro: boolean;
    }>
  >(() =>
    visibleAvatars.map((item) => ({
      item,
      active: true,
      expanded: true,
      skipIntro: true,
    })),
  );

  useEffect(() => {
    const visibleIds = new Set(visibleAvatars.map((item) => item.id));

    setSlots((prev) => {
      const next: Array<{
        item: PickerItem;
        active: boolean;
        expanded: boolean;
        skipIntro: boolean;
      }> = [];
      const seen = new Set<string>();

      for (const slot of prev) {
        const current = visibleAvatars.find((i) => i.id === slot.item.id);
        if (current) {
          next.push({
            item: current,
            active: true,
            expanded: true,
            skipIntro: slot.skipIntro,
          });
          seen.add(current.id);
        } else if (slot.active || slot.expanded) {
          next.push({
            ...slot,
            active: false,
            expanded: false,
            skipIntro: false,
          });
        }
      }

      for (const item of visibleAvatars) {
        if (!seen.has(item.id)) {
          next.push({ item, active: true, expanded: false, skipIntro: false });
        }
      }

      return next;
    });

    const raf = requestAnimationFrame(() => {
      setSlots((prev) =>
        prev.map((slot) =>
          visibleIds.has(slot.item.id) ? { ...slot, expanded: true } : slot,
        ),
      );
    });

    const timer = window.setTimeout(() => {
      setSlots((prev) => prev.filter((slot) => visibleIds.has(slot.item.id)));
    }, 220);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [visibleAvatars]);

  const normalizedAlign: "start" | "center" | "end" =
    align === "left"
      ? "start"
      : align === "right"
        ? "end"
        : align;

  const { surfaceRef, contentRef, neckRef } = useLiquidEmerge({
    open: isOpen,
    side,
    align: normalizedAlign,
    duration: 520,
    gap: 10,
    fadeFrom: 0.35,
    wavyBounce: true,
  });

  const toggleItem = useCallback(
    (item: PickerItem) => {
      if (item.disabled || disabled) return;

      const isCurrentlySelected = selectedIds.includes(item.id);
      let nextIds: string[];

      if (multiple) {
        nextIds = isCurrentlySelected
          ? selectedIds.filter((id) => id !== item.id)
          : [...selectedIds, item.id];
      } else {
        nextIds = isCurrentlySelected ? [] : [item.id];
      }

      if (value === undefined) {
        setInternalSelected(nextIds);
      }
      onValueChange?.(nextIds);
      onChange?.(nextIds);

      playSound(isCurrentlySelected ? "unselect" : "select", { volume });

      if (!multiple) {
        setOpenState(false, false);
        triggerRef.current?.focus();
      }
    },
    [
      disabled,
      multiple,
      onChange,
      onValueChange,
      selectedIds,
      setOpenState,
      value,
      volume,
    ],
  );

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        setOpenState(true);
      }
      requestAnimationFrame(() => {
        const enabledIndex = items.findIndex((item) => !item.disabled);
        if (enabledIndex >= 0) {
          optionRefs.current[enabledIndex]?.focus();
        }
      });
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const dir = event.key === "ArrowDown" ? 1 : -1;
      for (let step = 1; step <= items.length; step++) {
        const nextIndex = (index + dir * step + items.length) % items.length;
        if (!items[nextIndex]?.disabled) {
          optionRefs.current[nextIndex]?.focus();
          break;
        }
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative inline-flex items-center", className)}
    >
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        onClick={() => setOpenState(!isOpen)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "group relative z-10 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-2 py-1.5 text-fg shadow-[2px_4px_12px_rgba(0,0,0,0.08)] outline-none transition-[border-color,background-color] duration-150 focus:outline-none focus-visible:outline-none",
          "hover:border-border-strong/50 hover:bg-subtle/60",
          "disabled:cursor-not-allowed disabled:opacity-50",
          triggerClassName,
        )}
      >
        <span
          className="flex items-center pl-0.5 leading-none"
          style={{ minHeight: avatarSize }}
        >
          {slots.map((slot, idx) => {
            const itemIndex = items.findIndex((entry) => entry.id === slot.item.id);

            return (
              <span
                key={slot.item.id}
                className={cn(
                  styles.avatarStackItem,
                  "relative inline-flex items-center justify-center overflow-visible",
                )}
                style={{
                  width: slot.expanded ? avatarSize : 0,
                  height: avatarSize,
                  marginLeft: slot.expanded && idx > 0 ? -clampedOverlap : 0,
                  zIndex: slots.length - idx,
                  pointerEvents: slot.active ? "auto" : "none",
                }}
              >
                <Transition
                  show={slot.active}
                  type={["fade", "scale"]}
                  duration={220}
                  scale={0.55}
                  initialState={slot.skipIntro}
                  className="inline-flex items-center justify-center"
                >
                  <span className="inline-flex items-center justify-center rounded-full ring-2 ring-surface">
                    <PickerAvatar
                      item={slot.item}
                      index={itemIndex >= 0 ? itemIndex : idx}
                      size={avatarSize}
                    />
                  </span>
                </Transition>
              </span>
            );
          })}

          <span
            className={cn(
              styles.avatarStackItem,
              "relative inline-flex items-center justify-center overflow-visible",
            )}
            style={{
              width: overflowCount > 0 ? avatarSize : 0,
              height: avatarSize,
              marginLeft: overflowCount > 0 ? 6 : 0,
              pointerEvents: overflowCount > 0 ? "auto" : "none",
            }}
          >
            <Transition
              show={overflowCount > 0}
              type={["fade", "scale"]}
              duration={220}
              scale={0.55}
              initialState={false}
              className="inline-flex items-center justify-center"
            >
              <span
                className="relative inline-flex items-center justify-center rounded-full bg-subtle text-[11px] font-semibold text-fg-muted ring-2 ring-surface"
                style={{
                  width: avatarSize,
                  height: avatarSize,
                }}
              >
                +{overflowCount}
              </span>
            </Transition>
          </span>

          {selectedItems.length === 0 && (
            <Transition
              show={selectedItems.length === 0}
              type={["fade", "slideRight"]}
              duration={180}
              distance={4}
              initialState
              className="inline-flex items-center justify-center"
            >
              <span
                style={{ minHeight: avatarSize }}
                className="inline-flex items-center whitespace-nowrap px-1.5 text-xs font-medium text-fg-muted"
              >
                {placeholder}
              </span>
            </Transition>
          )}
        </span>

        <ChevronDown
          aria-hidden="true"
          className={cn(
            "mr-1 size-4 shrink-0 text-fg-muted transition-transform duration-200",
            isOpen && "rotate-180 text-fg",
          )}
        />
      </button>

      <div
        ref={neckRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-40 hidden border border-border bg-surface"
      />

      <div
        ref={surfaceRef}
        id={listboxId}
        role="listbox"
        aria-multiselectable={multiple}
        aria-hidden={!isOpen}
        className={cn(
          "absolute left-0 top-0 z-50 w-72 rounded-2xl border border-border bg-surface p-2 shadow-[2px_4px_12px_rgba(0,0,0,0.08)]",
          !isOpen && "pointer-events-none",
          panelClassName,
        )}
        style={{ visibility: isOpen ? "visible" : "hidden" }}
      >
        <div ref={contentRef} className="flex flex-col gap-0.5">
          {items.map((item, idx) => {
            const isSelected = selectedIds.includes(item.id);

            return (
              <button
                key={item.id}
                ref={(el) => {
                  optionRefs.current[idx] = el;
                }}
                type="button"
                role="option"
                aria-selected={isSelected}
                tabIndex={isOpen ? 0 : -1}
                disabled={item.disabled}
                onClick={() => toggleItem(item)}
                onKeyDown={(event) => handleOptionKeyDown(event, idx)}
                className={cn(
                  "focus-ring-visible flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors duration-150",
                  "hover:bg-subtle/80 active:scale-[0.99]",
                  "disabled:cursor-not-allowed disabled:opacity-45",
                )}
              >
                <PickerAvatar item={item} index={idx} size={36} />

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium leading-tight text-fg">
                    {item.name}
                  </span>
                  {item.role && (
                    <span className="mt-0.5 block truncate text-xs text-fg-muted">
                      {item.role}
                    </span>
                  )}
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-md border transition-all duration-150",
                    isSelected
                      ? "border-primary bg-primary text-primary-fg scale-100"
                      : "border-border bg-transparent text-transparent scale-95",
                  )}
                >
                  <Check className="size-3.5" strokeWidth={2.75} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Picker;
