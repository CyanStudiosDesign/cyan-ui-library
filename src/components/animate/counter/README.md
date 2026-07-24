# Counter

Digit-reel counter animation built on the shared motion trigger contract.

## Installation

This module is installed automatically with its consuming component or can be copied from the source directory.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Counter } from "@/components/animate/counter";
```

## Usage

```tsx
import { Counter } from "@/components/animate/counter";

export function Example() {
  return <Counter value={128} trigger="in-view" />;
}
```

## API

The public prop contract is exported as `CounterProps` when the component accepts props. Provider hooks and compound subcomponents are exported from the same directory barrel.

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Shared utilities: `cn`, `motion`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Counter.module.css`, `Counter.tsx`, `index.ts`

## Examples

- See the usage example above and the source exports in `index.ts`.
