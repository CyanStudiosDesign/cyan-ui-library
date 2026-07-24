# Scroll Area

A clean vertical scroll container used to present densely packed text rows or list logs within a fixed-height box layout gracefully.

## Installation

```bash
cyan add scroll-area
```

Manual setup:

- Copy the scroll-area component file directly into your local components/ui directory.
- Verify your theme tokens declare your base border styles and foreground text metrics cleanly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { ScrollArea } from "@/components/ui/scroll-area";
```

## Usage

```tsx
import ScrollArea from "@/components/ui/scroll-area/ScrollArea";

export default function ScrollAreaDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <ScrollArea
        title="Tags"
        items={[
          "v1.2.0-beta.50",
          "v1.2.0-beta.49",
          "v1.2.0-beta.48",
          "v1.2.0-beta.47",
          "v1.2.0-beta.46",
          "v1.2.0-beta.45"
        ]}
        height="240px"
      />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | — | An array of text string options to load and display cleanly inside the scroll list grid matrix. |
| `title` | `string` | — | An optional header descriptive label written in tiny capitals at the topmost margin line of the container box. |
| `height` | `string` | `"300px"` | The strict physical height layout limit (such as 240px or 20rem) applied to the box container frame track before scroll bars show up. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `ScrollArea.tsx`, `index.ts`

## Examples

- **Default Version Tags List:** Standard base container displaying release tracking tag metrics inside a compact vertical layout.
- **Release Production History:** An isolated logging stream showcasing historical semantic version benchmarks with explicit scrolling threshold metrics.
- **Package Dependency Tracking Matrix:** Demonstrates how text string list parameters render cleanly within dedicated box constraint structures.

Interactive examples: [Scroll Area documentation](/docs/component/scroll-area).
