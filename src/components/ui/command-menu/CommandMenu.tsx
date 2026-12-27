"use client";

import React, {
  useState,
  createContext,
  useContext,
  useRef,
  useEffect,
  useId,
  useCallback,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { Search } from "lucide-react";

interface CommandContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  registerItem: (id: string, isVisible: boolean) => void;
  unregisterItem: (id: string) => void;
  visibleItemsCount: number;
}

export interface CommandProps {
  children: ReactNode;
  className?: string;
  open?: boolean; 
  onOpenChange?: (open: boolean) => void; 
  enableGlobalShortcut?: boolean; // <-- NEW PROP ADDED HERE
  overlayClassName?: string;
}
export interface CommandTriggerProps {
  children: ReactNode;
  className?: string;
}
export interface CommandInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}
export interface CommandListProps {
  children: ReactNode;
  className?: string;
}
export interface CommandGroupProps {
  children: ReactNode;
  heading?: string;
  className?: string;
}
export interface CommandItemProps {
  children: ReactNode;
  onSelect?: () => void;
  className?: string;
  disabled?: boolean;
  icon?: ReactNode;
  iconClassName?: string;
  keywords?: string[];
  shortcut?: ReactNode;
  value?: string;
}
export interface CommandEmptyProps {
  children: ReactNode;
  className?: string;
}
export interface CommandShortcutProps {
  children: ReactNode;
  className?: string;
}
export interface CommandSeparatorProps {
  className?: string;
}

const CommandContext = createContext<CommandContextType | undefined>(undefined);

// ==========================================
// Custom Hook: useCommand()
// ==========================================
export const useCommand = () => {
  const context = useContext(CommandContext);
  if (!context)
    throw new Error(
      "Command sub-components must be used within a <Command /> wrapper",
    );
  return context;
};

export function Command({ 
  className,
  children, 
  open, 
  onOpenChange, 
  enableGlobalShortcut = false,
  overlayClassName,
}: CommandProps) {

  const [internalOpen, setInternalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleItemsMap, setVisibleItemsMap] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);
 
  const isOpen = open !== undefined ? open : internalOpen;

  const setIsOpen = useCallback((value: boolean | ((prev: boolean) => boolean)) => {
    if (onOpenChange !== undefined) {
      const nextOpen = typeof value === "function" ? value(isOpen) : value;
      if (!nextOpen) {
        setSearchQuery("");
        setVisibleItemsMap({});
      }
      onOpenChange(nextOpen);
    } else {
      const nextOpen = typeof value === "function" ? value(isOpen) : value;
      if (!nextOpen) {
        setSearchQuery("");
        setVisibleItemsMap({});
      }
      setInternalOpen(value);
    }
  }, [isOpen, onOpenChange]);

  const visibleItemsCount = Object.values(visibleItemsMap).filter(Boolean).length;

  const registerItem = useCallback((id: string, isVisible: boolean) => {
    setVisibleItemsMap((prev) => {
      if (prev[id] === isVisible) return prev;
      return { ...prev, [id]: isVisible };
    });
  }, []);

  const unregisterItem = useCallback((id: string) => {
    setVisibleItemsMap((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const focusCommandItem = useCallback((direction: "first" | "last" | "next" | "previous") => {
    const items = Array.from(
      containerRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="option"]:not(:disabled)',
      ) ?? [],
    );

    if (items.length === 0) return;

    const activeElement = document.activeElement;
    const activeIndex = items.findIndex((item) => item === activeElement);

    const nextIndex = (() => {
      if (direction === "first") return 0;
      if (direction === "last") return items.length - 1;
      if (activeIndex === -1) return direction === "next" ? 0 : items.length - 1;
      if (direction === "next") return (activeIndex + 1) % items.length;
      return (activeIndex - 1 + items.length) % items.length;
    })();

    items[nextIndex]?.focus();
  }, []);

  useEffect(() => {
    if (isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    if (!enableGlobalShortcut) return; 

    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [enableGlobalShortcut, setIsOpen]); 
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      const target = event.target as HTMLElement | null;
      const isTextInput =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable;

      if (
        isTextInput &&
        ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
      ) {
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusCommandItem("next");
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        focusCommandItem("previous");
      }

      if (event.key === "Home") {
        event.preventDefault();
        focusCommandItem("first");
      }

      if (event.key === "End") {
        event.preventDefault();
        focusCommandItem("last");
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [focusCommandItem, isOpen, setIsOpen]);

  const childrenArray = React.Children.toArray(children);
  const triggerChild = childrenArray.find(
    (child) => React.isValidElement(child) && child.type === CommandTrigger,
  );
  
  const modalContentChildren = childrenArray.filter(
    (child) => !(React.isValidElement(child) && child.type === CommandTrigger),
  );

  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      let frame2 = 0;
      const frame1 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(frame1);
        cancelAnimationFrame(frame2);
      };
    }
    setVisible(false);
    const timer = window.setTimeout(() => setRendered(false), 95);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  return (
    <CommandContext.Provider
      value={{
        isOpen,
        setIsOpen,
        searchQuery,
        setSearchQuery,
        registerItem,
        unregisterItem,
        visibleItemsCount,
      }}
    >
      {triggerChild}

      {rendered && (
        <div
          className={cn(
            "fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-overlay backdrop-blur-sm transition-opacity",
            visible ? "opacity-100 duration-150 ease-out" : "opacity-0 duration-[85ms] ease-in",
            overlayClassName,
          )}
        >
          <div
            ref={containerRef}
            data-command-panel
            style={{
              transform: visible ? "scale(1)" : isOpen ? "scale(0.5)" : "scale(0.92)",
              opacity: visible ? 1 : 0,
              transition: visible
                ? "transform 160ms cubic-bezier(0.22, 1, 0.36, 1), opacity 130ms ease-out"
                : "transform 85ms ease-in, opacity 75ms ease-in",
            }}
            className={cn(
              "flex w-[calc(100vw-var(--spacing-8))] max-w-sm origin-center flex-col overflow-visible rounded-lg border border-border bg-surface shadow-lg will-change-transform",
              className,
            )}
          >
            {modalContentChildren}
          </div>
        </div>
      )}
    </CommandContext.Provider>
  );
}

// ==========================================
// 2. Command Trigger Component
// ==========================================
export function CommandTrigger({ children, className = "" }: CommandTriggerProps) {
  const { setIsOpen } = useCommand();

  return (
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      className={cn(
        "text-sm text-fg-muted bg-surface border border-border px-3 py-2 rounded-lg hover:bg-subtle transition-colors",
        className,
      )}
    >
      {children}
    </button>
  );
}

// ==========================================
// 3. Command Input
// ==========================================
export function CommandInput({
  className = "",
  placeholder = "Type a command or search...",
  autoFocus = true,
  ...props
}: CommandInputProps) {
  const { searchQuery, setSearchQuery } = useCommand();
  const isSearching = searchQuery.trim().length > 0;

  return (
    <div
      className={cn(
        "flex items-center gap-3 border-b border-border px-4 py-3",
        isSearching ? "mb-0" : "mb-0",
      )}
    >
      <Search className="h-4 w-4 shrink-0 text-fg-subtle" />
      <input
        {...props}
        autoFocus={autoFocus}
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            event.stopPropagation();
            const items = Array.from(
              event.currentTarget
                .closest("[data-command-panel]")
                ?.querySelectorAll<HTMLButtonElement>(
                  '[role="option"]:not(:disabled)',
                ) ?? [],
            );

            const item = event.key === "ArrowDown" ? items[0] : items.at(-1);
            item?.focus();
          }
        }}
        placeholder={placeholder}
        className={cn(
          "flex w-full bg-transparent text-sm font-medium leading-none text-fg placeholder:text-fg-muted focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      />
    </div>
  );
}

// ==========================================
// 4. Command List
// ==========================================
export function CommandList({ children, className = "" }: CommandListProps) {
  return (
    <div
      className={cn(
        "max-h-80 overflow-y-auto overflow-x-visible p-3 no-scrollbar",
        className,
      )}
      role="listbox"
    >
      {children}
    </div>
  );
}

// ==========================================
// 5. Command Group
// ==========================================
export function CommandGroup({
  children,
  heading,
  className = "",
}: CommandGroupProps) {
  const { searchQuery } = useCommand();
  const shouldShowHeading = heading && !searchQuery.trim();

  return (
    <div
      className={cn(
        "overflow-hidden",
        !searchQuery.trim() ? "py-1" : "py-0",
        className,
      )}
      role="group"
    >
      {shouldShowHeading && (
        <div className="px-2 py-1.5 text-xs font-medium leading-none text-fg-muted">
          {heading}
        </div>
      )}
      {children}
    </div>
  );
}

// ==========================================
// 6. Command Item
// ==========================================
export function CommandItem({
  children,
  onSelect,
  className = "",
  disabled = false,
  icon,
  iconClassName,
  keywords = [],
  shortcut,
  value,
}: CommandItemProps) {
  const { setIsOpen, searchQuery, registerItem, unregisterItem } = useCommand();
  const itemId = useId();

  const matchesSearch = () => {
    if (!searchQuery) return true;
    const query = searchQuery.trim().toLowerCase();
    const childrenText = typeof children === "string" ? children : "";
    const textToSearch = [value, childrenText, ...keywords]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return textToSearch.includes(query);
  };

  const isVisible = matchesSearch();

  useEffect(() => {
    registerItem(itemId, isVisible);
    return () => unregisterItem(itemId);
  }, [itemId, isVisible, registerItem, unregisterItem]);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      disabled={disabled}
      role="option"
      aria-selected={false}
      onClick={() => {
        if (disabled) return;
        onSelect?.();
        setIsOpen(false);
      }}
      className={cn(
        "flex min-h-10 w-full items-center justify-between rounded-md px-2 py-2 text-sm font-medium text-fg-muted transition-colors",
        disabled
          ? "opacity-50 cursor-not-allowed pointer-events-none"
          : "hover:bg-subtle hover:text-fg focus:bg-subtle focus:text-fg focus:outline-none focus-ring-visible",
        className,
      )}
    >
      <div className="flex w-full min-w-0 items-center gap-3 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0 [&>span:first-of-type]:truncate">
        {icon && (
          <span
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-md bg-subtle text-fg-muted",
              iconClassName,
            )}
          >
            {icon}
          </span>
        )}
        {children}
        {shortcut && <CommandShortcut>{shortcut}</CommandShortcut>}
      </div>
    </button>
  );
}

// ==========================================
// 7. Command Empty
// ==========================================
export function CommandEmpty({ children, className = "" }: CommandEmptyProps) {
  const { searchQuery, visibleItemsCount } = useCommand();
  if (!searchQuery.trim() || visibleItemsCount > 0) return null;

  return (
    <div className={cn("px-3 py-6 text-center text-sm text-fg-muted", className)}>
      {children}
    </div>
  );
}

// ==========================================
// 8. Command Shortcut
// ==========================================
export function CommandShortcut({ children, className = "" }: CommandShortcutProps) {
  return (
    <span
      className={cn(
        "ml-auto shrink-0 pl-4 text-xs font-medium tracking-normal text-fg-subtle",
        className,
      )}
    >
      {children}
    </span>
  );
}

// ==========================================
// 9. Command Separator (UPDATED)
// ==========================================
export function CommandSeparator({ className = "", alwaysVisible = false }: CommandSeparatorProps & { alwaysVisible?: boolean }) {
  const { searchQuery } = useCommand();
  if (searchQuery.trim() && !alwaysVisible) return null;
  
  return <hr className={cn("my-1 border-t border-border", className)} />;
}
