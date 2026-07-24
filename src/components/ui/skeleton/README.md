# Skeleton

A pulsing placeholder shape used to mimic the layout of loading content, providing a smooth user experience while data loads asynchronously.

## Installation

```bash
cyan add skeleton
```

Manual setup:

- Copy the skeleton component file directly into your local components/ui directory.
- Ensure your Tailwind configuration includes support for the native animate-pulse structural animation utility.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Skeleton } from "@/components/ui/skeleton";
```

## Usage

```tsx
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonDemo() {
  return (
    <div className="w-full max-w-sm p-4 bg-surface border border-border rounded-xl shadow-sm space-y-4 mx-auto">
      <div className="flex items-center gap-3">
        {/* Circular Media Loading Placeholder */}
        <Skeleton className="h-10 w-10 rounded-full shrink-0" />

        {/* Text Line Placeholders */}
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>

      {/* Block Detail Content Placeholder */}
      <div className="space-y-2 pt-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | `undefined` | Custom style and layout utilities forwarded onto the placeholder div to define specific heights, widths, and rounding rules via your cn() merge utility tool. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Skeleton.tsx`, `index.ts`

## Examples

- **Wireframe Layout Configurations:** Bundled layouts displaying an mock profile content block placeholder alongside a standalone card structure.

Interactive examples: [Skeleton documentation](/docs/component/skeleton).
