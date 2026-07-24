# Context Menu

A custom right-click menu system that overrides the browser's default menu to show a floating box of actions right where your mouse cursor clicked.

## Installation

```bash
cyan add context-menu
```

Manual setup:

- Copy the context menu component files directly into your local components/ui directory.
- Ensure you have mapped your background and text state tokens cleanly inside your global tailwind layers setup.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { ContextMenu } from "@/components/ui/context-menu";
```

## Usage

```tsx
export default function ContextMenuDemo() {
  return (
    <ContextMenu>
      <div className="flex w-full h-48 items-center justify-center rounded-xl bg-subtle/30 border border-dashed border-border text-xs text-fg-muted">
        Right-click inside this canvas to trigger workspace file metrics.
      </div>

      <ContextMenuContent>
        <ContextMenuItem>View Project Details</ContextMenuItem>
        <ContextMenuItem>Duplicate Configuration</ContextMenuItem>
        <ContextMenuItem separator />
        <ContextMenuItem disabled>Download Source Logs</ContextMenuItem>
        <ContextMenuItem separator />
        <ContextMenuItem className="text-danger hover:bg-danger-subtle">Archive Workspace</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ContextMenu.children` | `React.ReactNode` | — | The element block area (like a canvas or card row) that intercepts right-clicks, wrapping both the clickable target skin and the menu items panel. |
| `ContextMenuContent.children` | `React.ReactNode` | — | The collection list of action choices or separator lines to build and draw inside the floating popover panel. |
| `ContextMenuItem.separator` | `boolean` | `false` | When turned on, changes that item row into a thin horizontal line helper to split action blocks into clean visual categories. |
| `ContextMenuItem.disabled` | `boolean` | `false` | Locks down the row option, fading it out visually, swapping the cursor symbol, and preventing mouse click triggers from firing. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `ContextMenu.tsx`, `ContextMenuContent.tsx`, `ContextMenuItem.tsx`, `index.ts`

## Examples

- **Canvas Context Menu:** A standalone workspace testing area that overrides native browser menus across a broad layout surface.
- **Data Row List Integration:** Shows context menu interactions bound individually across dynamic repeating feed items.

Interactive examples: [Context Menu documentation](/docs/component/context-menu).
