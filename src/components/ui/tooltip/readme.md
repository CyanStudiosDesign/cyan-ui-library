# Tooltip

A small context information bubble that floats into view when a user hovers over an element, providing a helpful description or shortcut tip.

## Installation

```bash
cyan add tooltip
```

Manual setup:

- Copy the tooltip component file directly into your local components/ui directory.
- Verify that your global CSS configurations declare target z-indices for popover layers seamlessly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Tooltip } from "@/components/ui/tooltip";
```

## Usage

```tsx
import * as React from "react";
import Tooltip from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return (
    <div className="flex justify-center p-12 bg-surface border border-border rounded-xl shadow-sm w-full max-w-sm mx-auto">
      <Tooltip tooltipText="Add to workspace library" position="top" duration={200}>
        <button className="px-4 py-2 bg-primary text-fg-inverse rounded-md text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
          Hover Over Me
        </button>
      </Tooltip>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tooltipText` | `string` | — | The description text message or short tip displayed inside the floating info bubble. |
| `position` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Controls which cardinal side of the trigger element the popup bubble emerges from. |
| `duration` | `75 \| 100 \| 150 \| 200 \| 300 \| 500` | `200` | The fade transition animation timing framework (measured in milliseconds) applied when toggling visibility. |
| `className` | `string` | `undefined` | Custom style classes appended directly onto the popover bubble container layer via your cn() merge utility tool. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Tooltip.tsx`, `index.ts`

## Examples

- **Placement Direction Layouts:** Bundled layouts displaying tooltips anchored above, below, or to the sides of active button triggers.

Interactive examples: [Tooltip documentation](/docs/component/tooltip).
