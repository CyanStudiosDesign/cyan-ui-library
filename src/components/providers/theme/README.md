# Theme Provider

Persistent light and dark theme context for Cyan UI.

## Installation

This module is installed automatically with its consuming component or can be copied from the source directory.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { ThemeProvider } from "@/components/providers/theme";
```

## Usage

```tsx
import { ThemeProvider } from "@/components/providers/theme";

export function Example() {
  return <ThemeProvider>{children}</ThemeProvider>;
}
```

## API

The public prop contract is exported as `ThemeProviderProps` when the component accepts props. Provider hooks and compound subcomponents are exported from the same directory barrel.

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `ThemeProvider.tsx`, `index.ts`

## Examples

- See the usage example above and the source exports in `index.ts`.
