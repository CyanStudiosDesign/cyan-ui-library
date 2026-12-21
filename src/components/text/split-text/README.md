# Split Text

Text entrance animation with character, word, or line sequencing.

## Installation

This module is installed automatically with its consuming component or can be copied from the source directory.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { SplitText } from "@/components/text/split-text";
```

## Usage

```tsx
import { SplitText } from "@/components/text/split-text";

export function Example() {
  return <SplitText text="Build expressive interfaces." />;
}
```

## API

The public prop contract is exported as `SplitTextProps` when the component accepts props. Provider hooks and compound subcomponents are exported from the same directory barrel.

With `splitType="chars"`, use `characterLayout="flat"` to lay out each
character, including spaces, as an individual item in a parent grid or flex
container. The default `"words"` layout groups characters by word.

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Shared utilities: `motion`
- Runtime packages: none
- Peer requirements: `react`
- Source files: `SplitText.module.css`, `SplitText.tsx`, `index.ts`

## Examples

- See the usage example above and the source exports in `index.ts`.
