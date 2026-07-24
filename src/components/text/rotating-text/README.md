# Rotating Text

Animated text that cycles through a list of words or phrases.

## Installation

This module is installed automatically with its consuming component or can be copied from the source directory.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { RotatingText } from "@/components/text/rotating-text";
```

## Usage

```tsx
import { RotatingText } from "@/components/text/rotating-text";

export function Example() {
  return <RotatingText texts={["Fast", "Typed", "Composable"]} />;
}
```

## API

The public prop contract is exported as `RotatingTextProps` when the component accepts props. Provider hooks and compound subcomponents are exported from the same directory barrel.

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Shared utilities: `cn`, `motion`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `RotatingText.module.css`, `RotatingText.tsx`, `index.ts`

## Examples

- See the usage example above and the source exports in `index.ts`.
