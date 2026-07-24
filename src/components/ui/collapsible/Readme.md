# Collapsible

An expandable drawer box panel that lets users click to show or hide details, keeping busy dashboard layouts tidy and readable.

## Installation

```bash
cyan add collapsible
```

Manual setup:

- Copy the collapsible component files directly into your local components/ui directory.
- Ensure lucide-react is installed in your setup to handle the toggle chevron arrows.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Collapsible } from "@/components/ui/collapsible";
```

## Usage

```tsx
export default function CollapsibleDemo() {
  return (
    <Collapsible>
      <div className="flex items-center justify-between p-3 bg-surface border border-border rounded-t-xl">
        <span className="font-medium text-sm text-fg">Advanced Repository Settings</span>
        <CollapsibleTrigger />
      </div>
      <CollapsibleContent>
        <div className="p-4 border-x border-b border-border bg-subtle/50 text-xs text-fg-muted flex flex-col gap-2 rounded-b-xl">
          <p>Configure internal deployment keys, environmental security tokens, and fallback webhook destinations.</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `CollapsibleContent.alwaysVisible` | `boolean` | `false` | When turned on, it ignores the toggle switch and keeps that container permanently visible on screen. |
| `Collapsible.children` | `React.ReactNode` | — | The collection of trigger buttons and hidden details elements placed inside the wrapper layer. |
| `CollapsibleTrigger.children` | `React.ReactNode` | — | An optional slot to swap out the default chevron graphics for your own custom icon or text indicators. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Collapsible.tsx`, `index.ts`

## Examples

- **Persistent Summary Layer Layout:** Features a permanent content preview summary row on display alongside conditional dropdown metadata.
- **Standard Toggle Reveal Panel:** A clean header trigger component that expands directly down into structural system option layouts.

Interactive examples: [Collapsible documentation](/docs/component/collapsible).
