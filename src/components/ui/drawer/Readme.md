# Drawer

An overlay slide-out panel that can emerge from any edge of the viewport. Supports natural touch swiping and mouse dragging gestures so users can effortlessly drag them to dismiss.

## Installation

```bash
cyan add drawer
```

Manual setup:

- Copy the drawer, context, trigger, and content layout files directly into your components/ui directory.
- Verify that your global CSS includes the semantic z-index, radius, color, and shadow tokens used by the drawer.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Drawer } from "@/components/ui/drawer";
```

## Usage

```tsx
export default function DrawerDemo() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger>
        <button className="rounded-radius px-4 py-2.5 text-sm font-medium text-fg-inverse bg-primary hover:bg-primary-hover transition-colors shadow-sm focus-ring-visible">
          View Application Metrics
        </button>
      </DrawerTrigger>

      <DrawerContent>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-fg">Workspace Profile Data</h3>
            <p className="text-xs text-fg-muted mt-1">Review active environmental endpoints and deployment clusters synced across your regional servers.</p>
          </div>

          <div className="p-4 rounded-radius bg-subtle/50 border border-border space-y-2 font-mono text-xs text-fg-muted">
            <div className="flex justify-between"><span>Active Node:</span><span className="text-success-strong">edge-worker-asia</span></div>
            <div className="flex justify-between"><span>SSL Matrix:</span><span className="text-fg font-medium">TLSv1.3 Certified</span></div>
            <div className="flex justify-between"><span>Next Sync:</span><span>July 3, 2026</span></div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Controls which side of the screen viewport boundary the sliding panel emerges from (top drops, bottom sheets, left shelves, or right sidebars). |
| `Drawer.children` | `React.ReactNode` | — | Accepts your group of drawer trigger and layout content components, injecting the core interaction provider layer. |
| `DrawerTrigger.children` | `React.ReactNode` | — | The clickable button or active wrapper element mapped to open the panel overlay layer. |
| `DrawerContent.children` | `React.ReactNode` | — | The custom inner items, forms, descriptions, or layouts to render inside the slide-locked presentation frame. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Drawer.tsx`, `DrawerContent.tsx`, `DrawerContext.tsx`, `DrawerTrigger.tsx`, `index.ts`

## Examples

- **Default Bottom Drawer Metrics View:** Standard layout showing structural system profile logs sliding cleanly from the bottom sheet track.
- **Positional Entry Side Options:** Demonstrates multiple distinct orientation modes across the screen view boundary, including bottom sheets, left shelves, and right sidebars.

Interactive examples: [Drawer documentation](/docs/component/drawer).
