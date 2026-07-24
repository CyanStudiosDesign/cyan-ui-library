"use client";

import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export type SearchCommandItem = {
  id: string;
  label: string;
  description?: string;
  group?: string;
  href?: string;
  keywords?: string[];
  icon?: ReactNode;
};

export type SearchCommandProps = {
  items: SearchCommandItem[];
  onSelect?: (item: SearchCommandItem) => void;
  placeholder?: string;
  emptyMessage?: string;
  shortcut?: string | false;
  triggerLabel?: string;
  trigger?: ReactNode;
  triggerClassName?: string;
  panelClassName?: string;
  overlayClassName?: string;
};

function isEditableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  );
}

function searchableValue(item: SearchCommandItem) {
  return [item.label, item.description, item.group, ...(item.keywords ?? [])]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase();
}

export function SearchCommand({
  items,
  onSelect,
  placeholder = "Search documentation...",
  emptyMessage = "No results found.",
  shortcut = "/",
  triggerLabel = "Search",
  trigger,
  triggerClassName,
  panelClassName,
  overlayClassName,
}: SearchCommandProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return items;

    return items.filter((item) =>
      searchableValue(item).includes(normalizedQuery),
    );
  }, [items, query]);

  const groupedItems = useMemo(() => {
    const groups = new Map<string, SearchCommandItem[]>();
    for (const item of filteredItems) {
      const group = item.group ?? "Results";
      groups.set(group, [...(groups.get(group) ?? []), item]);
    }
    return [...groups.entries()];
  }, [filteredItems]);

  function close() {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }

  function selectItem(item: SearchCommandItem) {
    close();
    if (onSelect) {
      onSelect(item);
    } else if (item.href) {
      window.location.assign(item.href);
    }
  }

  useEffect(() => {
    if (!shortcut) return;

    function handleShortcut(event: KeyboardEvent) {
      if (
        !event.defaultPrevented &&
        event.key === shortcut &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        setOpen(true);
      }
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, [shortcut]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const activeItem = panelRef.current?.querySelector<HTMLElement>(
      `[data-search-index="${activeIndex}"]`,
    );
    activeItem?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        filteredItems.length ? (current + 1) % filteredItems.length : 0,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        filteredItems.length
          ? (current - 1 + filteredItems.length) % filteredItems.length
          : 0,
      );
    }

    if (event.key === "Enter" && filteredItems[activeIndex]) {
      event.preventDefault();
      selectItem(filteredItems[activeIndex]);
    }
  }

  let itemIndex = 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex h-10 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-fg-muted transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50",
          triggerClassName,
        )}
        aria-label={`Open ${triggerLabel}`}
      >
        {trigger ?? (
          <>
            <Search aria-hidden="true" className="size-4" />
            <span>{triggerLabel}</span>
            {shortcut ? (
              <kbd className="ml-2 rounded-md border border-border bg-canvas px-1.5 py-0.5 font-mono text-[0.65rem] text-fg-subtle">
                {shortcut}
              </kbd>
            ) : null}
          </>
        )}
      </button>

      {open ? (
        <div
          className={cn(
            "fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[16vh] backdrop-blur-md",
            overlayClassName,
          )}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={triggerLabel}
            className={cn(
              "w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/50",
              panelClassName,
            )}
          >
            <div className="flex h-16 items-center gap-3 border-b border-border px-4 sm:px-5">
              <Search aria-hidden="true" className="size-5 shrink-0 text-fg-subtle" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={placeholder}
                aria-controls={listId}
                aria-activedescendant={
                  filteredItems[activeIndex]
                    ? `${listId}-${filteredItems[activeIndex].id}`
                    : undefined
                }
                className="min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-fg-subtle"
              />
              <button
                type="button"
                onClick={close}
                className="flex h-8 items-center gap-1 rounded-lg border border-border bg-canvas px-2 font-mono text-[0.65rem] text-fg-subtle transition-colors hover:text-fg"
                aria-label="Close search"
              >
                <span className="hidden sm:inline">esc</span>
                <X aria-hidden="true" className="size-3.5 sm:hidden" />
              </button>
            </div>

            <div
              id={listId}
              role="listbox"
              aria-label="Search results"
              className="no-scrollbar max-h-[min(25rem,55vh)] overflow-y-auto p-2"
            >
              {filteredItems.length ? (
                groupedItems.map(([group, groupItems]) => (
                  <section key={group} className="py-1">
                    <h2 className="px-3 py-2 text-[0.65rem] font-semibold tracking-[0.14em] text-fg-subtle uppercase">
                      {group}
                    </h2>
                    {groupItems.map((item) => {
                      const currentIndex = itemIndex++;
                      const active = currentIndex === activeIndex;

                      return (
                        <button
                          key={item.id}
                          id={`${listId}-${item.id}`}
                          type="button"
                          role="option"
                          aria-selected={active}
                          data-search-index={currentIndex}
                          onMouseEnter={() => setActiveIndex(currentIndex)}
                          onClick={() => selectItem(item)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors",
                            active
                              ? "bg-secondary/10 text-fg"
                              : "text-fg-muted hover:bg-subtle hover:text-fg",
                          )}
                        >
                          {item.icon ? (
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-canvas text-fg-muted">
                              {item.icon}
                            </span>
                          ) : null}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-current">
                              {item.label}
                            </span>
                            {item.description ? (
                              <span className="mt-0.5 block truncate text-xs text-fg-subtle">
                                {item.description}
                              </span>
                            ) : null}
                          </span>
                          {item.href ? (
                            <span className="hidden max-w-40 truncate font-mono text-[0.65rem] text-fg-subtle sm:block">
                              {item.href}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </section>
                ))
              ) : (
                <div className="flex min-h-36 items-center justify-center px-6 text-center text-sm text-fg-subtle">
                  {emptyMessage} {query ? <strong className="ml-1 text-fg">“{query}”</strong> : null}
                </div>
              )}
            </div>

            <div className="hidden items-center gap-4 border-t border-border px-5 py-2.5 text-[0.65rem] text-fg-subtle sm:flex">
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span className="ml-auto">esc Close</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default SearchCommand;
