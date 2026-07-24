# Separator

A minimalist layout divider line used to split content blocks in rows or separate inline links side-by-side inside headers or menus.

## Installation

```bash
cyan add separator
```

Manual setup:

- Copy the separator component file directly into your local components/ui directory.
- Verify that your global theme variables expose the default bg-border color utility token.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Separator } from "@/components/ui/separator";
```

## Usage

```tsx
import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="flex flex-col gap-3 p-4 bg-surface border border-border rounded-xl max-w-sm shadow-sm mx-auto">
      <div className="space-y-1">
        <h4 className="text-sm font-medium text-fg">Cyan Core Pipeline</h4>
        <p className="text-xs text-fg-muted">An open-source interface rendering kit designed for developers.</p>
      </div>

      {/* Horizontal Separator Line */}
      <Separator variant="horizontal" />

      <div className="flex h-5 items-center gap-4 text-xs font-mono text-fg-subtle">
        <span>Docs</span>
        <Separator variant="vertical" />
        <span>Source Logs</span>
        <Separator variant="vertical" />
        <span>Sandbox</span>
      </div>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"horizontal" \| "vertical"` | `"horizontal"` | Controls whether the divider draws a flat 1px horizontal line spanning the container width, or a straight vertical thin column pillar matching the container height. |
| `className` | `string` | `undefined` | Custom style definitions passed directly onto the underlying div tag wrapper layer using your cn() utility merge tool. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Separator.tsx`, `index.ts`

## Examples

- **Display Alignment Orientations:** Bundled layouts displaying full-width horizontal division lines alongside small vertical divider pillars designed for navigation chains.

Interactive examples: [Separator documentation](/docs/component/separator).
