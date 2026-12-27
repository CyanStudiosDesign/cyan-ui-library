# Tooltip Group

Shared tooltip container where adjacent triggers share a single floating tooltip bubble that glides and sways smoothly between items.

## Installation

```bash
cyan ui tooltip-group
```

## Import

```tsx
import { TooltipGroup, TooltipGroupItem } from "@/components/ui/tooltip-group";
```

## Usage

```tsx
<TooltipGroup className="gap-1.5 rounded-xl border border-border bg-surface p-1.5">
  <TooltipGroupItem tooltipText="Bold">
    <button className="p-2">B</button>
  </TooltipGroupItem>
  <TooltipGroupItem tooltipText="Italic">
    <button className="p-2">I</button>
  </TooltipGroupItem>
</TooltipGroup>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Side of the trigger where the shared tooltip appears. |
| `sway` | `boolean` | `true` | Enables velocity-driven tilt as the tooltip moves. |
| `gap` | `number` | `10` | Distance in pixels between trigger and tooltip. |

## Accessibility

Supports keyboard focus and Escape dismissal, and disables spring glide/sway when `prefers-reduced-motion` is enabled.

## Dependencies

- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Source files: `TooltipGroup.tsx`, `index.ts`

## Examples

- **Shared Swaying Tooltip:** Toolbar buttons sharing one gliding tooltip bubble.
