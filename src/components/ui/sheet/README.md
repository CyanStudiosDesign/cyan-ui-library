# Sheet

An overlay slide-out content drawer that emerges from any edge of the viewport screen, built with compound blocks to house secondary workflows, filters, or contextual menu actions.

## Installation

```bash
cyan add sheet
```

Manual setup:

- Copy the sheet component file directly into your local components/ui directory.
- Ensure your global template variables expose your default z-indices and backdrop opacity rules smoothly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Sheet } from "@/components/ui/sheet";
```

## Usage

```tsx
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet/Sheet";

export default function SheetDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Sheet side="right">
        <SheetTrigger className="flex gap-1 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-lg text-sm text-primary hover:bg-primary/10 transition-colors">
          <span>Open Configuration</span>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="text-lg font-bold text-fg">Filter Configuration</SheetTitle>
            <SheetDescription className="text-xs text-fg-muted mt-1">
              Refine and scope the metrics workspace collection parameters currently displayed on your active layout cards.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-3 pt-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-fg block">Environment Scope</label>
              <select className="w-full text-xs border border-border bg-canvas text-fg rounded-md p-2 outline-none">
                <option>Production Edge Clusters</option>
                <option>Staging Core Sandboxes</option>
              </select>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
```

## API

Pass `open` and `onOpenChange` to control the sheet. It opens with a spring
from the chosen side and respects reduced motion. A controlled sheet can
close when a link inside it is selected.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"right"` | Controls which screen viewport edge boundary line the slide-out box emerges from. |
| `children` | `React.ReactNode` | — | The structural collection array of trigger actions and content drawer components loaded inside this provider tree. |
| `className` | `string` | `undefined` | Custom style classes appended directly onto the underlying structural content sheet div layer using the standard cn() utility tool. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Sheet.tsx`, `index.ts`

## Examples

- **Filter Configuration Layout:** Standard configuration side drawer rendering drop-down parameter scopes.
- **Workspace Preferences Side Panel:** Demonstrates multiple preference selection fields organized cleanly inside a contextual layout drawer.
- **Account Profile Inspector:** An isolated workflow drawer mapped to surface core user details and administrative clearance ranks.

Interactive examples: [Sheet documentation](/docs/component/sheet).
