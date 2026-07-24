# Resizable Layout

A layout splitter component that divides space into adjustable side-by-side or stacked panels. Users can click and drag a central divider line to resize the panels dynamically.

## Installation

```bash
cyan add resizable
```

Manual setup:

- Copy the resizable component file directly into your local components/ui directory.
- Ensure you apply clear height container constraints (such as h-screen or h-96) on the outer parent wrapper to provide an explicit dimensional frame.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Resizable } from "@/components/ui/resizable";
```

## Usage

```tsx
import Resizable from "@/components/ui/resizable";

export default function ResizableDemo() {
  return (
    <Resizable
      className="h-96 border border-border rounded-xl overflow-hidden shadow-sm bg-canvas"
      leftPanel={<div className="h-full p-4 flex items-center justify-center bg-surface text-xs font-mono text-fg-muted">Left Panel View</div>}
      rightPanel={<div className="h-full p-4 flex items-center justify-center bg-subtle/30 text-xs font-mono text-fg-muted">Right Panel View</div>}
    />
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `leftPanel` | `React.ReactNode` | — | The first panel component template content. This renders on the left side in horizontal mode or at the top slot in vertical mode. |
| `rightPanel` | `React.ReactNode` | — | The second panel component template content. This renders on the right side in horizontal mode or at the bottom slot in vertical mode. |
| `direction` | `"horizontal" \| "vertical"` | `"horizontal"` | Controls the split layout orientation vector, altering the mouse drag tracking coordinates to handle rows or columns. |
| `defaultLeftWidth` | `number` | `50` | The initial sizing percentage allocated to the first panel upon mounting. |
| `minLeftWidth` | `number` | `2` | The lowest threshold percentage the first panel can compress down to before the divider locks up. |
| `maxLeftWidth` | `number` | `98` | The maximum threshold percentage the first panel can stretch up to before the divider locks up. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Resizable.tsx`, `index.ts`

## Examples

- **Resizing Axis Arrangements:** Bundled layouts showing horizontal left-to-right division bars alongside stacked top-to-bottom configurations.
- **Multi-Pane Panel Nesting:** Demonstrates complex panel nesting layout configurations. Placing a secondary vertical Resizable block inside a primary horizontal slot builds a three-pane IDE workspace layout.

Interactive examples: [Resizable Layout documentation](/docs/component/resizable).
