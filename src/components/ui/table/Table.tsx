import * as React from "react";
import { cn } from "@/lib/utils";

export type TableContainerProps = React.HTMLAttributes<HTMLDivElement>;

export function TableContainer({
  className,
  ...props
}: TableContainerProps) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto rounded-radius border border-border bg-canvas shadow-sm",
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
      className={cn("mt-3 text-sm text-fg-muted", className)}
      {...props}
    />
  );
});
TableCaption.displayName = "TableCaption";
