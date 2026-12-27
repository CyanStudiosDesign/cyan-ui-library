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
import { ChevronRight, Search, X } from "lucide-react";
import { createPortal } from "react-dom";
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
  jumpItems?: SearchCommandItem[];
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
  jumpItems,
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
  const [rendered, setRendered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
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
    const timer = window.setTimeout(() => setRendered(false), 120);
    return () => window.clearTimeout(timer);
  }, [open]);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const showJumps = !query.trim() && Boolean(jumpItems?.length);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return jumpItems?.length ? jumpItems : items;

    return items.filter((item) =>
      searchableValue(item).includes(normalizedQuery),
    );
  }, [items, jumpItems, query]);

  const groupedItems = useMemo(() => {
    const groups = new Map<string, SearchCommandItem[]>();
    for (const item of filteredItems) {
      const group = item.group ?? "Results";
      groups.set(group, [...(groups.get(group) ?? []), item]);
    }
    return [...groups.entries()];
  }, [filteredItems]);
  const results = useMemo(() => groupedItems.flatMap(([, groupItems]) => groupItems), [groupedItems]);
  const resultIndexes = useMemo(() => new Map(results.map(({ id }, index) => [id, index])), [results]);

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
    if (!open || !rendered) return;

    const focusFrame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    });

    return () => {
      window.cancelAnimationFrame(focusFrame);
    };
  }, [open, rendered]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const triggerButton = triggerRef.current;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      triggerButton?.focus({ preventScroll: true });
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

    if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      selectItem(results[activeIndex]);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex h-10 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-fg-muted transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50",
          triggerClassName,
        )}
        aria-label={`Open ${triggerLabel}`}
        aria-haspopup="dialog"
        aria-expanded={open}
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

      {rendered && typeof document !== "undefined"
        ? createPortal(
            <div
              className={cn(
                "fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-3 pt-[12dvh] backdrop-blur-sm transition-opacity sm:px-6 sm:pt-[16dvh]",
                visible ? "opacity-100 duration-150 ease-out" : "opacity-0 duration-100 ease-in",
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
            style={{
              transform: visible ? "translateY(0) scale(1)" : "translateY(-8px) scale(0.94)",
              opacity: visible ? 1 : 0,
              transition: visible
                ? "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 140ms ease-out"
                : "transform 100ms ease-in, opacity 90ms ease-in",
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && !event.defaultPrevented) {
                event.preventDefault();
                close();
              }
              if (event.key !== "Tab") return;
              const focusable = panelRef.current?.querySelectorAll<HTMLElement>('input, button:not([tabindex="-1"])');
              if (!focusable?.length) return;
              const first = focusable[0];
              const last = focusable[focusable.length - 1];
              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }}
            className={cn(
              "w-full max-w-2xl overflow-hidden rounded-[calc(var(--radius)+0.5rem)] border border-border bg-surface shadow-2xl shadow-black/40 will-change-transform",
              panelClassName,
            )}
          >
            <div className="flex h-14 items-center gap-3 border-b border-border px-4">
              <Search aria-hidden="true" className="size-5 shrink-0 text-fg-muted" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={placeholder}
                role="combobox"
                aria-label={triggerLabel}
                aria-expanded="true"
                aria-autocomplete="list"
                aria-controls={listId}
                aria-activedescendant={
                  results[activeIndex]
                    ? `${listId}-${results[activeIndex].id}`
                    : undefined
                }
                className="min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-fg-subtle"
              />
              <button
                type="button"
                onClick={close}
                className="focus-ring-visible flex size-8 items-center justify-center rounded-md bg-subtle font-mono text-xs text-fg-muted transition-colors hover:text-fg sm:w-auto sm:px-2"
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
              className="max-h-[min(23rem,58dvh)] overflow-y-auto overscroll-contain bg-surface p-2 sm:p-3"
            >
              {filteredItems.length ? (
                groupedItems.map(([group, groupItems]) => (
                  <section key={group} role="group" aria-label={showJumps ? "Jump to" : group} className="py-1">
                    <h2 className="px-2 pb-2 pt-1 text-xs font-medium text-fg-muted">
                      {showJumps ? "Jump to" : group}
                    </h2>
                    <div className={cn("grid gap-1", showJumps && "sm:grid-cols-2 sm:gap-2")}>
                    {groupItems.map((item) => {
                      const currentIndex = resultIndexes.get(item.id);
                      const active = currentIndex === activeIndex;

                      return (
                        <button
                          key={item.id}
                          id={`${listId}-${item.id}`}
                          type="button"
                          role="option"
                          tabIndex={-1}
                          aria-selected={active}
                          data-search-index={currentIndex}
                          onMouseEnter={() => {
                            if (currentIndex !== undefined) setActiveIndex(currentIndex);
                          }}
                          onClick={() => selectItem(item)}
                          className={cn(
                            "flex min-w-0 w-full items-center gap-3 rounded-radius px-2.5 py-2 text-left transition-colors sm:px-3",
                            active
                              ? "bg-subtle text-fg"
                              : "text-fg",
                          )}
                        >
                          {item.icon ? (
                            <span className={cn("grid size-9 shrink-0 place-items-center rounded-md text-fg-muted", active ? "bg-surface text-fg" : "bg-subtle")}>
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
                          {item.href && active ? (
                            <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-fg-muted" />
                          ) : null}
                        </button>
                      );
                    })}
                    </div>
                  </section>
                ))
              ) : (
                <div className="flex min-h-36 items-center justify-center px-6 text-center text-sm text-fg-subtle">
                  {emptyMessage} {query ? <strong className="ml-1 text-fg">“{query}”</strong> : null}
                </div>
              )}
            </div>

            <div className="hidden items-center gap-4 border-t border-border bg-surface px-4 py-2.5 text-xs text-fg-muted sm:flex">
              <span><kbd className="rounded-sm bg-subtle px-1.5 py-0.5">↑ ↓</kbd> Navigate</span>
              <span><kbd className="rounded-sm bg-subtle px-1.5 py-0.5">↵</kbd> Open</span>
              <span className="ml-auto">{showJumps ? "Quick links" : `${results.length} results`}</span>
            </div>
          </div>
        </div>,
            document.body,
          )
        : null}
    </>
  );
}

export default SearchCommand;
