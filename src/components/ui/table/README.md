# Table

A semantic data table primitive with token-based styling, responsive overflow, captions, footers, and optional keyboard-activatable rows.

## Installation

```bash
cyan ui table
```

Manual setup:

- Copy the table folder into your local components/ui directory.
- Use TableContainer around wide tables to preserve responsive horizontal scrolling.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Table } from "@/components/ui/table";
```

## Usage

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  { id: "INV-001", status: "Paid", amount: "$250.00" },
  { id: "INV-002", status: "Pending", amount: "$150.00" },
];

export default function TableDemo() {
  return (
    <TableContainer>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="font-medium">{invoice.id}</TableCell>
              <TableCell>{invoice.status}</TableCell>
              <TableCell className="text-right">{invoice.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `interactive` | `boolean` | `false` | TableRow prop that enables pointer affordance, focus visibility, and Enter/Space activation. |
| `selected` | `boolean` | `false` | TableRow prop that marks a row as selected and applies selected row styling. |
| `scope` | `"col" \| "row" \| string` | `"col"` | TableHead prop forwarded to the underlying th element for semantic header relationships. |
| `className` | `string` | `undefined` | Custom classes forwarded to every primitive so layout can be tailored per table. |
| `resizableColumns` | `boolean` | `true` | DataTable prop enabling drag-to-resize column handles (double-click to reset). |
| `reorderableColumns` | `boolean` | `true` | DataTable prop enabling drag-and-drop column reordering. |
| `reorderableRows` | `boolean` | `true` | DataTable prop adding a row drag handle with pointer and `ArrowUp`/`ArrowDown` reordering. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Table.tsx`, `index.ts`

## Examples

- **Default Table:** A semantic invoice table with caption, header cells, body rows, and footer totals.
- **Interactive Rows:** Rows can opt into focus, hover, Enter, and Space activation for selectable data tables.

Interactive examples: [Table documentation](/docs/component/table).
