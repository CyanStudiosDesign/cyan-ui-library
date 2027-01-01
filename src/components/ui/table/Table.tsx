"use client";

import * as React from "react";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  ChevronLeft,
  ChevronRight,
  GripVertical,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";

export type TableContainerProps = React.HTMLAttributes<HTMLDivElement>;

export function TableContainer({
  className,
  ...props
}: TableContainerProps) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto overflow-y-hidden rounded-radius border border-border bg-canvas shadow-sm",
        className
      )}
      {...props}
    />
  );
}

export type TableProps = React.TableHTMLAttributes<HTMLTableElement>;

export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, ...props }, ref) => {
    return (
      <table
        ref={ref}
        className={cn(
          "w-full caption-bottom border-collapse text-left text-sm text-fg",
          className
        )}
        {...props}
      />
    );
  }
);
Table.displayName = "Table";

export type TableHeaderProps =
  React.HTMLAttributes<HTMLTableSectionElement>;

export const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  TableHeaderProps
>(({ className, ...props }, ref) => {
  return (
    <thead
      ref={ref}
      className={cn("border-b border-border bg-surface", className)}
      {...props}
    />
  );
});
TableHeader.displayName = "TableHeader";

export type TableBodyProps = React.HTMLAttributes<HTMLTableSectionElement>;

export const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  TableBodyProps
>(({ className, ...props }, ref) => {
  return (
    <tbody
      ref={ref}
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
});
TableBody.displayName = "TableBody";

export type TableFooterProps =
  React.HTMLAttributes<HTMLTableSectionElement>;

export const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  TableFooterProps
>(({ className, ...props }, ref) => {
  return (
    <tfoot
      ref={ref}
      className={cn(
        "border-t border-border bg-surface font-medium text-fg",
        className
      )}
      {...props}
    />
  );
});
TableFooter.displayName = "TableFooter";

export type TableRowProps = React.HTMLAttributes<HTMLTableRowElement> & {
  interactive?: boolean;
  selected?: boolean;
};

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  (
    {
      className,
      interactive = false,
      selected = false,
      tabIndex,
      onKeyDown,
      onClick,
      ...props
    },
    ref
  ) => {
    return (
      <tr
        ref={ref}
        aria-selected={selected || undefined}
        tabIndex={interactive ? tabIndex ?? 0 : tabIndex}
        className={cn(
          "border-b border-border transition-colors data-[selected=true]:bg-subtle",
          interactive &&
            "focus-ring-visible cursor-pointer hover:bg-subtle focus-visible:outline-offset-[-2px]",
          className
        )}
        data-selected={selected ? "true" : undefined}
        onClick={onClick}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (
            !interactive ||
            event.defaultPrevented ||
            !onClick ||
            (event.key !== "Enter" && event.key !== " ")
          ) {
            return;
          }

          event.preventDefault();
          event.currentTarget.click();
        }}
        {...props}
      />
    );
  }
);
TableRow.displayName = "TableRow";

export type TableHeadProps = React.ThHTMLAttributes<HTMLTableCellElement>;

export const TableHead = React.forwardRef<
  HTMLTableCellElement,
  TableHeadProps
>(({ className, scope = "col", ...props }, ref) => {
  return (
    <th
      ref={ref}
      scope={scope}
      className={cn(
        "h-11 px-4 text-left align-middle text-xs font-semibold uppercase text-fg-muted",
        className
      )}
      {...props}
    />
  );
});
TableHead.displayName = "TableHead";

export type TableCellProps = React.TdHTMLAttributes<HTMLTableCellElement>;

export const TableCell = React.forwardRef<
  HTMLTableCellElement,
  TableCellProps
>(({ className, ...props }, ref) => {
  return (
    <td
      ref={ref}
      className={cn("px-4 py-3 align-middle text-fg", className)}
      {...props}
    />
  );
});
TableCell.displayName = "TableCell";

export type TableCaptionProps =
  React.HTMLAttributes<HTMLTableCaptionElement>;

export const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  TableCaptionProps
>(({ className, ...props }, ref) => {
  return (
    <caption
      ref={ref}
      className={cn("mt-3 pb-3 text-sm text-fg-muted", className)}
      {...props}
    />
  );
});
TableCaption.displayName = "TableCaption";

export interface DataTableColumn<T extends Record<string, unknown>> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: "left" | "right" | "center";
  width?: number;
  minWidth?: number;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  data: T[];
  columns: DataTableColumn<T>[];
  searchable?: boolean;
  searchPlaceholder?: string;
  selectable?: boolean;
  resizableColumns?: boolean;
  reorderableColumns?: boolean;
  reorderableRows?: boolean;
  pageSize?: number;
  onColumnOrderChange?: (columnKeys: (keyof T & string)[]) => void;
  onRowOrderChange?: (rows: T[]) => void;
  className?: string;
}

interface IndexedRow<T> {
  id: number;
  row: T;
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  searchable = true,
  searchPlaceholder = "Filter rows...",
  selectable = true,
  resizableColumns = true,
  reorderableColumns = true,
  reorderableRows = true,
  pageSize = 4,
  onColumnOrderChange,
  onRowOrderChange,
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<(keyof T & string) | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [selectedIds, setSelectedIds] = React.useState<Set<number>>(new Set());
  const [page, setPage] = React.useState(1);

  // Ordered rows state
  const [orderedRows, setOrderedRows] = React.useState<IndexedRow<T>[]>(() =>
    data.map((row, index) => ({ id: index, row }))
  );

  React.useEffect(() => {
    setOrderedRows(data.map((row, index) => ({ id: index, row })));
    setSelectedIds(new Set());
  }, [data]);

  // Column order state
  const [columnOrder, setColumnOrder] = React.useState<(keyof T & string)[]>(() =>
    columns.map((c) => c.key)
  );

  const columnKeysSignature = columns.map((c) => c.key).join("|");
  React.useEffect(() => {
    setColumnOrder((prev) => {
      const incomingKeys = columns.map((c) => c.key);
      const kept = prev.filter((k) => incomingKeys.includes(k));
      const added = incomingKeys.filter((k) => !kept.includes(k));
      return [...kept, ...added];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columnKeysSignature]);

  const orderedColumns = React.useMemo(() => {
    const map = new Map(columns.map((c) => [c.key, c]));
    return columnOrder
      .map((k) => map.get(k))
      .filter((c): c is DataTableColumn<T> => Boolean(c));
  }, [columns, columnOrder]);

  // Column widths state (px)
  const [columnWidths, setColumnWidths] = React.useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const col of columns) {
      if (typeof col.width === "number") initial[col.key] = col.width;
    }
    return initial;
  });
  const [resizingKey, setResizingKey] = React.useState<string | null>(null);
  const thRefs = React.useRef<Record<string, HTMLTableCellElement | null>>({});
  const rowRefs = React.useRef<Record<number, HTMLTableRowElement | null>>({});
  const suppressSortRef = React.useRef(false);

  // Smooth pointer-based drag lift state for columns & rows
  const [colDrag, setColDrag] = React.useState<{
    key: string;
    startIndex: number;
    hoverIndex: number;
    dx: number;
    colWidth: number;
  } | null>(null);
  const [rowDrag, setRowDrag] = React.useState<{
    id: number;
    startIndex: number;
    hoverIndex: number;
    dy: number;
    rowHeight: number;
  } | null>(null);

  const startResize = (
    e: React.PointerEvent<HTMLSpanElement>,
    col: DataTableColumn<T>
  ) => {
    if (!resizableColumns || e.button > 0) return;
    e.preventDefault();
    e.stopPropagation();

    // Snapshot all current header widths so switching to table-fixed doesn't jump
    const snapshot: Record<string, number> = { ...columnWidths };
    for (const c of orderedColumns) {
      if (snapshot[c.key] === undefined) {
        const el = thRefs.current[c.key];
        if (el) {
          snapshot[c.key] = Math.round(el.getBoundingClientRect().width);
        }
      }
    }
    setColumnWidths(snapshot);
    setResizingKey(col.key);

    const startX = e.clientX;
    const startWidth = snapshot[col.key] ?? 120;
    const minW = col.minWidth ?? 72;

    const onMove = (ev: PointerEvent) => {
      const nextWidth = Math.max(minW, Math.round(startWidth + (ev.clientX - startX)));
      setColumnWidths((prev) => ({ ...prev, [col.key]: nextWidth }));
    };

    const onUp = () => {
      setResizingKey(null);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const resetColumnWidth = (key: string) => {
    setColumnWidths((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const reorderColumnByIndex = React.useCallback(
    (fromIdx: number, toIdx: number) => {
      if (fromIdx === toIdx) return;
      setColumnOrder((prev) => {
        if (fromIdx < 0 || toIdx < 0 || fromIdx >= prev.length || toIdx >= prev.length) {
          return prev;
        }
        const next = [...prev];
        const [moved] = next.splice(fromIdx, 1);
        next.splice(toIdx, 0, moved);
        onColumnOrderChange?.(next);
        return next;
      });
    },
    [onColumnOrderChange],
  );

  const startColumnDrag = (
    e: React.PointerEvent<HTMLTableCellElement>,
    colKey: string,
    startIndex: number,
  ) => {
    if (!reorderableColumns || resizingKey !== null || e.button > 0) return;
    if ((e.target as HTMLElement).closest('[role="separator"]')) return;

    const rects = orderedColumns.map((c) => {
      const r = thRefs.current[c.key]?.getBoundingClientRect();
      return {
        key: c.key,
        centerX: r ? r.left + r.width / 2 : 0,
        width: r ? r.width : 120,
      };
    });

    const startX = e.clientX;
    const myRect = rects[startIndex];
    if (!myRect) return;
    const minDx = (rects[0]?.centerX ?? myRect.centerX) - myRect.centerX - 16;
    const maxDx =
      (rects[rects.length - 1]?.centerX ?? myRect.centerX) - myRect.centerX + 16;

    let active = false;
    let lastHover = startIndex;

    const onMove = (ev: PointerEvent) => {
      const rawDx = ev.clientX - startX;
      if (!active) {
        if (Math.abs(rawDx) < 6) return;
        active = true;
        suppressSortRef.current = true;
      }
      const dx = Math.min(maxDx, Math.max(minDx, rawDx));
      const curCenter = myRect.centerX + dx;
      let hoverIndex = startIndex;
      for (let i = 0; i < rects.length; i++) {
        if (i < startIndex && curCenter < rects[i].centerX) {
          hoverIndex = Math.min(hoverIndex, i);
        } else if (i > startIndex && curCenter > rects[i].centerX) {
          hoverIndex = Math.max(hoverIndex, i);
        }
      }
      if (hoverIndex !== lastHover) {
        lastHover = hoverIndex;
        playSound("tick", { sound: "hush", volume: 0.15 });
      }
      setColDrag({
        key: colKey,
        startIndex,
        hoverIndex,
        dx,
        colWidth: myRect.width,
      });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (active) {
        reorderColumnByIndex(startIndex, lastHover);
        window.setTimeout(() => {
          suppressSortRef.current = false;
        }, 0);
      }
      setColDrag(null);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const startRowDrag = (
    e: React.PointerEvent<HTMLButtonElement>,
    id: number,
    startIndex: number,
    pagedRows: IndexedRow<T>[],
  ) => {
    if (!reorderableRows || e.button > 0) return;
    e.preventDefault();

    const rects = pagedRows.map((item) => {
      const r = rowRefs.current[item.id]?.getBoundingClientRect();
      return {
        id: item.id,
        centerY: r ? r.top + r.height / 2 : 0,
        height: r ? r.height : 48,
      };
    });

    const startY = e.clientY;
    const myRect = rects[startIndex];
    if (!myRect) return;
    const minDy = (rects[0]?.centerY ?? myRect.centerY) - myRect.centerY - 12;
    const maxDy =
      (rects[rects.length - 1]?.centerY ?? myRect.centerY) - myRect.centerY + 12;

    let lastHover = startIndex;
    setRowDrag({
      id,
      startIndex,
      hoverIndex: startIndex,
      dy: 0,
      rowHeight: myRect.height,
    });

    const onMove = (ev: PointerEvent) => {
      const dy = Math.min(maxDy, Math.max(minDy, ev.clientY - startY));
      const curCenter = myRect.centerY + dy;
      let hoverIndex = startIndex;
      for (let i = 0; i < rects.length; i++) {
        if (i < startIndex && curCenter < rects[i].centerY) {
          hoverIndex = Math.min(hoverIndex, i);
        } else if (i > startIndex && curCenter > rects[i].centerY) {
          hoverIndex = Math.max(hoverIndex, i);
        }
      }
      if (hoverIndex !== lastHover) {
        lastHover = hoverIndex;
        playSound("tick", { sound: "hush", volume: 0.15 });
      }
      setRowDrag({
        id,
        startIndex,
        hoverIndex,
        dy,
        rowHeight: myRect.height,
      });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      if (lastHover !== startIndex && pagedRows[lastHover]) {
        moveRowById(id, pagedRows[lastHover].id);
      }
      setRowDrag(null);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  const moveRowById = (fromId: number, toId: number) => {
    if (fromId === toId) return;
    // Clear active sort so manual row order is immediately visible
    setSortKey(null);
    setOrderedRows((prev) => {
      const fromIdx = prev.findIndex((item) => item.id === fromId);
      const toIdx = prev.findIndex((item) => item.id === toId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      onRowOrderChange?.(next.map((item) => item.row));
      return next;
    });
  };

  const moveRowByOffset = (rowId: number, delta: -1 | 1) => {
    setSortKey(null);
    setOrderedRows((prev) => {
      const idx = prev.findIndex((item) => item.id === rowId);
      const targetIdx = idx + delta;
      if (idx === -1 || targetIdx < 0 || targetIdx >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(targetIdx, 0, moved);
      onRowOrderChange?.(next.map((item) => item.row));
      return next;
    });
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orderedRows;
    return orderedRows.filter(({ row }) =>
      orderedColumns.some((col) =>
        String(row[col.key] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
  }, [orderedRows, orderedColumns, query]);

  const sorted = React.useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const av = String(a.row[sortKey] ?? "");
      const bv = String(b.row[sortKey] ?? "");
      const cmp = av.localeCompare(bv, undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: keyof T & string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const allOnPageSelected =
    paged.length > 0 && paged.every(({ id }) => selectedIds.has(id));

  const toggleAllOnPage = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        paged.forEach(({ id }) => next.delete(id));
      } else {
        paged.forEach(({ id }) => next.add(id));
      }
      return next;
    });
  };

  const toggleRow = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const hasCustomWidths = Object.keys(columnWidths).length > 0;
  const extraCols = (reorderableRows ? 1 : 0) + (selectable ? 1 : 0);

  return (
    <div className={cn("w-full space-y-3", className)}>
      {searchable && (
        <div className="flex items-center justify-between gap-2">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="h-8 w-full rounded-radius border border-border bg-surface pl-8 pr-3 text-xs text-fg placeholder:text-fg-muted outline-none focus:border-border-strong"
            />
          </div>
          {selectable && selectedIds.size > 0 && (
            <span className="shrink-0 text-xs text-fg-muted">
              {selectedIds.size} selected
            </span>
          )}
        </div>
      )}

      <TableContainer>
        <Table className={cn(hasCustomWidths && "table-fixed")}>
          <TableHeader>
            <TableRow>
              {reorderableRows && (
                <TableHead className="w-9 px-2" aria-label="Reorder rows" />
              )}
              {selectable && (
                <TableHead className="w-11">
                  <Checkbox
                    boxSize={16}
                    aria-label="Select all rows"
                    checked={allOnPageSelected}
                    onChange={toggleAllOnPage}
                  />
                </TableHead>
              )}
              {orderedColumns.map((col, colIndex) => {
                const width = columnWidths[col.key];
                const isDragging = colDrag?.key === col.key;
                let shiftX = 0;
                if (colDrag && !isDragging) {
                  if (
                    colDrag.startIndex < colDrag.hoverIndex &&
                    colIndex > colDrag.startIndex &&
                    colIndex <= colDrag.hoverIndex
                  ) {
                    shiftX = -colDrag.colWidth;
                  } else if (
                    colDrag.startIndex > colDrag.hoverIndex &&
                    colIndex >= colDrag.hoverIndex &&
                    colIndex < colDrag.startIndex
                  ) {
                    shiftX = colDrag.colWidth;
                  }
                }
                const colTransform = isDragging
                  ? `translate3d(${colDrag.dx}px, 0, 0) scale(1.01)`
                  : shiftX
                    ? `translate3d(${shiftX}px, 0, 0)`
                    : undefined;

                return (
                  <TableHead
                    key={col.key}
                    ref={(el) => {
                      thRefs.current[col.key] = el;
                    }}
                    onPointerDown={(e) => startColumnDrag(e, col.key, colIndex)}
                    style={{
                      ...(width !== undefined
                        ? { width: `${width}px`, minWidth: `${col.minWidth ?? 72}px` }
                        : col.minWidth !== undefined
                          ? { minWidth: `${col.minWidth}px` }
                          : undefined),
                      transform: colTransform,
                      transition: isDragging
                        ? "box-shadow 180ms ease"
                        : colDrag
                          ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                          : undefined,
                      zIndex: isDragging ? 25 : undefined,
                      backgroundColor: isDragging ? "var(--color-surface)" : undefined,
                      boxShadow: isDragging
                        ? "0 12px 28px -8px rgba(0, 0, 0, 0.22)"
                        : undefined,
                    }}
                    className={cn(
                      "group/th relative select-none",
                      reorderableColumns && "cursor-grab active:cursor-grabbing",
                      col.align === "right" && "text-right",
                      col.align === "center" && "text-center",
                    )}
                  >
                    <div
                      className={cn(
                        "flex items-center gap-1.5 overflow-hidden",
                        col.align === "right" && "justify-end",
                        col.align === "center" && "justify-center",
                      )}
                    >
                      {reorderableColumns && (
                        <GripVertical
                          className="h-3.5 w-3.5 shrink-0 text-fg-subtle opacity-0 transition-opacity group-hover/th:opacity-70"
                          aria-hidden="true"
                        />
                      )}
                      {col.sortable ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (suppressSortRef.current) return;
                            toggleSort(col.key);
                          }}
                          className="inline-flex min-w-0 cursor-pointer items-center gap-1 truncate transition-colors hover:text-fg"
                        >
                          <span className="truncate">{col.header}</span>
                          {sortKey === col.key ? (
                            sortDir === "asc" ? (
                              <ArrowUp className="h-3 w-3 shrink-0" />
                            ) : (
                              <ArrowDown className="h-3 w-3 shrink-0" />
                            )
                          ) : (
                            <ArrowUpDown className="h-3 w-3 shrink-0 opacity-50" />
                          )}
                        </button>
                      ) : (
                        <span className="truncate">{col.header}</span>
                      )}
                    </div>

                    {resizableColumns && (
                      <span
                        role="separator"
                        aria-orientation="vertical"
                        aria-label={`Resize ${col.header} column`}
                        onPointerDown={(e) => startResize(e, col)}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          resetColumnWidth(col.key);
                        }}
                        onMouseDown={(e) => e.stopPropagation()}
                        className={cn(
                          "absolute top-1.5 right-0 bottom-1.5 z-10 w-2 cursor-col-resize touch-none select-none",
                          "after:absolute after:top-0 after:right-0.5 after:bottom-0 after:w-0.5 after:rounded-full after:transition-colors",
                          resizingKey === col.key
                            ? "after:bg-fg"
                            : "after:bg-transparent group-hover/th:after:bg-border-strong hover:after:bg-fg",
                        )}
                      />
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paged.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={orderedColumns.length + extraCols}
                  className="py-6 text-center text-xs text-fg-muted"
                >
                  No matching results.
                </TableCell>
              </TableRow>
            ) : (
              paged.map(({ row, id }, pageIndex) => {
                const isSelected = selectedIds.has(id);
                const isRowDragging = rowDrag?.id === id;
                let shiftY = 0;
                if (rowDrag && !isRowDragging) {
                  if (
                    rowDrag.startIndex < rowDrag.hoverIndex &&
                    pageIndex > rowDrag.startIndex &&
                    pageIndex <= rowDrag.hoverIndex
                  ) {
                    shiftY = -rowDrag.rowHeight;
                  } else if (
                    rowDrag.startIndex > rowDrag.hoverIndex &&
                    pageIndex >= rowDrag.hoverIndex &&
                    pageIndex < rowDrag.startIndex
                  ) {
                    shiftY = rowDrag.rowHeight;
                  }
                }
                const rowTransform = isRowDragging
                  ? `translate3d(0, ${rowDrag.dy}px, 0) scale(1.01)`
                  : shiftY
                    ? `translate3d(0, ${shiftY}px, 0)`
                    : undefined;

                return (
                  <TableRow
                    key={id}
                    ref={(el) => {
                      rowRefs.current[id] = el;
                    }}
                    selected={isSelected}
                    style={{
                      transform: rowTransform,
                      transition: isRowDragging
                        ? "box-shadow 180ms ease"
                        : rowDrag
                          ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                          : undefined,
                      zIndex: isRowDragging ? 30 : undefined,
                      position: isRowDragging ? "relative" : undefined,
                      backgroundColor: isRowDragging ? "var(--color-surface)" : undefined,
                      boxShadow: isRowDragging
                        ? "0 16px 36px -10px rgba(0, 0, 0, 0.28), 0 4px 12px -2px rgba(0, 0, 0, 0.12)"
                        : undefined,
                    }}
                  >
                    {reorderableRows && (
                      <TableCell className="w-9 px-2">
                        <button
                          type="button"
                          onPointerDown={(e) => startRowDrag(e, id, pageIndex, paged)}
                          onKeyDown={(e) => {
                            if (e.key === "ArrowUp") {
                              e.preventDefault();
                              moveRowByOffset(id, -1);
                            } else if (e.key === "ArrowDown") {
                              e.preventDefault();
                              moveRowByOffset(id, 1);
                            }
                          }}
                          aria-label={`Reorder row ${pageIndex + 1}`}
                          className="inline-flex h-6 w-6 cursor-grab touch-none items-center justify-center rounded-radius text-fg-subtle transition-colors hover:bg-subtle hover:text-fg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:cursor-grabbing"
                        >
                          <GripVertical className="h-3.5 w-3.5" />
                        </button>
                      </TableCell>
                    )}
                    {selectable && (
                      <TableCell className="w-11">
                        <Checkbox
                          boxSize={16}
                          aria-label={`Select row ${pageIndex + 1}`}
                          checked={isSelected}
                          onChange={() => toggleRow(id)}
                        />
                      </TableCell>
                    )}
                    {orderedColumns.map((col, colIndex) => {
                      const isColDragging = colDrag?.key === col.key;
                      let shiftX = 0;
                      if (colDrag && !isColDragging) {
                        if (
                          colDrag.startIndex < colDrag.hoverIndex &&
                          colIndex > colDrag.startIndex &&
                          colIndex <= colDrag.hoverIndex
                        ) {
                          shiftX = -colDrag.colWidth;
                        } else if (
                          colDrag.startIndex > colDrag.hoverIndex &&
                          colIndex >= colDrag.hoverIndex &&
                          colIndex < colDrag.startIndex
                        ) {
                          shiftX = colDrag.colWidth;
                        }
                      }
                      const cellTransform = isColDragging
                        ? `translate3d(${colDrag.dx}px, 0, 0) scale(1.01)`
                        : shiftX
                          ? `translate3d(${shiftX}px, 0, 0)`
                          : undefined;
                      return (
                        <TableCell
                          key={col.key}
                          style={{
                            transform: cellTransform,
                            transition: isColDragging
                              ? "box-shadow 180ms ease"
                              : colDrag
                                ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
                                : undefined,
                            zIndex: isColDragging ? 20 : undefined,
                            position: isColDragging ? "relative" : undefined,
                            backgroundColor: isColDragging ? "var(--color-surface)" : undefined,
                          }}
                          className={cn(
                            "truncate",
                            col.align === "right" && "text-right",
                            col.align === "center" && "text-center",
                          )}
                        >
                          {col.render
                            ? col.render(row[col.key], row)
                            : String(row[col.key] ?? "")}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <div className="flex items-center justify-between text-xs text-fg-muted">
        <span>
          Page {safePage} of {totalPages} ({sorted.length} rows)
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            className="flex h-7 w-7 items-center justify-center rounded-radius border border-border bg-surface text-fg transition-colors hover:bg-subtle disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
            className="flex h-7 w-7 items-center justify-center rounded-radius border border-border bg-surface text-fg transition-colors hover:bg-subtle disabled:opacity-40"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
