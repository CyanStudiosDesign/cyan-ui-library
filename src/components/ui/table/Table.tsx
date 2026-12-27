import * as React from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/cn";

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
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  data: T[];
  columns: DataTableColumn<T>[];
  searchable?: boolean;
  searchPlaceholder?: string;
  selectable?: boolean;
  pageSize?: number;
  className?: string;
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  searchable = true,
  searchPlaceholder = "Filter rows...",
  selectable = true,
  pageSize = 4,
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = React.useState("");
  const [sortKey, setSortKey] = React.useState<(keyof T & string) | null>(null);
  const [sortDir, setSortDir] = React.useState<"asc" | "desc">("asc");
  const [selectedIds, setSelectedIds] = React.useState<Set<number>>(new Set());
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = data.map((row, index) => ({ row, index }));
    if (!q) return rows;
    return rows.filter(({ row }) =>
      columns.some((col) =>
        String(row[col.key] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
  }, [data, columns, query]);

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
    paged.length > 0 && paged.every(({ index }) => selectedIds.has(index));

  const toggleAllOnPage = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        paged.forEach(({ index }) => next.delete(index));
      } else {
        paged.forEach(({ index }) => next.add(index));
      }
      return next;
    });
  };

  const toggleRow = (index: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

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
            <span className="text-xs text-fg-muted shrink-0">
              {selectedIds.size} selected
            </span>
          )}
        </div>
      )}

      <TableContainer>
        <Table>
          <TableHeader>
            <TableRow>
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
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className={cn(
                    col.align === "right" && "text-right",
                    col.align === "center" && "text-center",
                  )}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1 hover:text-fg transition-colors cursor-pointer"
                    >
                      <span>{col.header}</span>
                      {sortKey === col.key ? (
                        sortDir === "asc" ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        )
                      ) : (
                        <ArrowUpDown className="h-3 w-3 opacity-50" />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paged.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="py-6 text-center text-xs text-fg-muted"
                >
                  No matching results.
                </TableCell>
              </TableRow>
            ) : (
              paged.map(({ row, index }) => {
                const isSelected = selectedIds.has(index);
                return (
                  <TableRow key={index} selected={isSelected}>
                    {selectable && (
                      <TableCell className="w-11">
                        <Checkbox
                          boxSize={16}
                          aria-label={`Select row ${index + 1}`}
                          checked={isSelected}
                          onChange={() => toggleRow(index)}
                        />
                      </TableCell>
                    )}
                    {columns.map((col) => (
                      <TableCell
                        key={col.key}
                        className={cn(
                          col.align === "right" && "text-right",
                          col.align === "center" && "text-center",
                        )}
                      >
                        {col.render
                          ? col.render(row[col.key], row)
                          : String(row[col.key] ?? "")}
                      </TableCell>
                    ))}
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
