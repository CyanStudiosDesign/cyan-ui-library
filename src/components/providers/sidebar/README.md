# Sidebar Provider

State provider used by the Sidebar component.

## Installation

This module is installed automatically with its consuming component or can be copied from the source directory.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { SidebarProvider } from "@/components/providers/sidebar";
```

## Usage

```tsx
import { SidebarProvider } from "@/components/providers/sidebar";

export function Example() {
  return <SidebarProvider>{children}</SidebarProvider>;
}
```

## API

The public prop contract is exported as `SidebarProviderProps` when the component accepts props. Provider hooks and compound subcomponents are exported from the same directory barrel.

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `SidebarProvider.tsx`, `index.ts`

## Examples

- See the usage example above and the source exports in `index.ts`.
