# Badge

A small, compact label used to highlight statuses, tag items into categories, or show count updates at a quick glance.

## Installation

```bash
cyan add badge
```

Manual setup:

- Copy the badge component file into your local components/ui directory.
- Make sure your global CSS exposes the design system color tokens used by the badge variants.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Badge } from "@/components/ui/badge";
```

## Usage

```tsx
import {
  Archive,
  Check,
  Circle,
  ClipboardList,
  Minus,
  Plus,
  X,
} from "lucide-react";
import Badge from "@/components/ui/badge/Badge";

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge variant="info" icon={<Circle className="size-3" />}>
        In progress
      </Badge>
      <Badge variant="info" severity="outline" icon={<Plus className="size-3" />}>
        To-do
      </Badge>
      <Badge variant="warning" icon={<ClipboardList className="size-3" />}>
        In Review
      </Badge>
      <Badge variant="success" icon={<Check className="size-3" />}>
        Done
      </Badge>
      <Badge variant="error" icon={<Minus className="size-3" />}>
        Not Started
      </Badge>
      <Badge variant="error" severity="outline" icon={<X className="size-3" />}>
        Blocked
      </Badge>
      <Badge variant="neutral" severity="solid" icon={<Archive className="size-3" />}>
        Archived
      </Badge>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"neutral" \| "info" \| "success" \| "warning" \| "error"` | `"neutral"` | Selects the color theme to reflect the status meaning (e.g., green for positive success, red for an alert error). |
| `severity` | `"solid" \| "subtle" \| "outline"` | `"subtle"` | Controls the overall visual depth. Switch between full dark backgrounds, light pastel tones, or empty framed outlines. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Changes the height, width padding spaces, and font sizing of the label container. |
| `icon` | `React.ReactNode` | — | Accepts a graphic image asset or custom SVG illustration to be rendered right beside your text label. |
| `iconPosition` | `"left" \| "right"` | `"left"` | Chooses which side of the text label the icon asset should sit on. |
| `disabled` | `boolean` | `false` | Turns the tag gray and switches off any hovering response or click properties. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Badge.tsx`, `index.ts`

## Examples

- **Color Meanings and Style Weights:** A showcase grouping basic background colors next to their style variations (Solid fills, Subtle backgrounds, or clean Outlines).
- **Sizing Options and Disabled State:** Bundled examples illustrating the small, medium, large, and extra-large layouts alongside the grayed-out locked view.
- **Icons and Loading Indicators:** Shows how to tuck inside third-party graphical icons on either the left or right side, or inject custom animation loading spinners.

Interactive examples: [Badge documentation](/docs/component/badge).
