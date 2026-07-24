# Theme Toggle

A simple toggle button that switches your application appearance back and forth between light and dark visual themes.

## Installation

```bash
cyan add theme-toggle
```

Manual setup:

- Copy the theme-toggle component file directly into your local components/ui directory.
- Ensure a valid `ThemeProvider` is initialized near the root of your React application.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { ThemeToggle } from "@/components/ui/theme-toggle";
```

## Usage

```tsx
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function ThemeToggleDemo() {
  return (
    <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-xl shadow-sm max-w-xs mx-auto">
      <span className="text-sm font-medium text-fg">Interface Theme</span>
      <ThemeToggle />
    </div>
  );
}
```

## API

`ThemeToggleProps` extends the native button attributes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | `undefined` | Adds custom classes to the button. |
| `aria-label` | `string` | Generated from the target theme | Overrides the accessible button label. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Providers: `theme-provider`
- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `ThemeToggle.tsx`, `index.ts`

## Examples

- **Header Menu Placements:** Bundled layouts displaying the standard theme selection action row inside a card workspace setting module.

Interactive examples: [Theme Toggle documentation](/docs/component/theme-toggle).
