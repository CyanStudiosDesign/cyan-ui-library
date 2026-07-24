# Pagination

A clean row of navigation buttons that lists page numbers alongside previous and next selectors, allowing users to browse through large sets of data across multiple pages easily.

## Installation

```bash
cyan add pagination
```

Manual setup:

- Copy the pagination core sub-files directly into your local components/ui/pagination directory.
- Ensure you verify that your core surface color mappings support selective high-emphasis active button variations cleanly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Pagination } from "@/components/ui/pagination";
```

## Usage

```tsx
import * as React from "react";
import Pagination from "@/components/ui/pagination/Pagination";

export default function PaginationDemo() {
  const [currentPage, setCurrentPage] = React.useState(1);
  return (
    <div className="flex w-full justify-center mx-auto">
      <Pagination
        currentPage={currentPage}
        totalPages={10}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `currentPage` | `number` | — | The number of the page that is currently active and highlighted on the screen. |
| `totalPages` | `number` | — | The total count of available pages. This decides how many button blocks are created in the row. |
| `onPageChange` | `(page: number) => void` | — | A callback function triggered whenever a user clicks on any page number or navigation arrow, passing up the selected new page index. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Pagination.tsx`, `PaginationButton.tsx`, `PaginationNext.tsx`, `PaginationPrevious.tsx`, `index.ts`

## Examples

- **Default Navigation Layout:** Standard page layout tracking dead-center row alignments across a 10-page dataset.
- **Compact Dataset Sizing:** An enclosed layout displaying a truncated 5-page setup paired with instructional status titles.

Interactive examples: [Pagination documentation](/docs/component/pagination).
