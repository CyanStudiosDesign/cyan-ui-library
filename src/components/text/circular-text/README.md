# Circular Text

Motion-aware text arranged around a configurable circular path.

## Installation

This module is installed automatically with its consuming component or can be copied from the source directory.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { CircularText } from "@/components/text/circular-text";
```

## Usage

```tsx
import { CircularText } from "@/components/text/circular-text";

export function Example() {
  return <CircularText text="CYAN UI • MOTION •" />;
}
```

## API

The public prop contract is exported as `CircularTextProps` when the component accepts props. Provider hooks and compound subcomponents are exported from the same directory barrel.

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Shared utilities: `cn`, `motion`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `CircularText.module.css`, `CircularText.tsx`, `index.ts`

## Examples

- See the usage example above and the source exports in `index.ts`.
