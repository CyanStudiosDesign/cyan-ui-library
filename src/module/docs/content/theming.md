---
title: Theming
description: Learn how Cyan UI uses global tokens to keep components consistent across light mode, dark mode, and custom brands.
---

## The Mental Model

Cyan UI components should not know exact colors. They should know the role a
style plays.

Instead of writing a fixed color such as `bg-white` or `text-black`, components
use semantic utilities:

```tsx
<div className="rounded-radius border border-border bg-surface text-fg">
  Theme-aware content
</div>
```

When the theme changes, the class names stay the same. Only the token values in
`globals.css` change.

## Where Tokens Live

The theme lives in:

```text
src/app/globals.css
```

Tailwind reads the values inside `@theme` and turns them into utilities such as
`bg-canvas`, `bg-surface`, `text-fg`, `border-border`, and `rounded-radius`.

Dark mode overrides the same token names under:

```css
[data-theme="dark"] {
  --color-canvas: #0e0b1a;
  --color-surface: #171324;
  --color-fg: #ffffff;
}
```

That means components only need to use the correct role. The theme decides what
that role looks like.

## Core Color Roles

Use these first. Most components do not need anything else.

| Token | Use For |
| --- | --- |
| `bg-canvas` | Page and app backgrounds |
| `bg-surface` | Cards, sidebars, popovers, panels |
| `bg-subtle` | Hover states, soft grouping, quiet rows |
| `text-fg` | Primary text, labels, active values |
| `text-fg-muted` | Descriptions, helper text, secondary labels |
| `text-fg-subtle` | Placeholders, disabled hints, timestamps |
| `border-border` | Default outlines and dividers |
| `border-border-strong` | Active or emphasized borders |

Filled actions should use matching foreground tokens:

```tsx
<button className="rounded-radius bg-primary px-4 py-2 text-primary-fg">
  Continue
</button>
```

## Status Colors

Success, warning, danger, and info colors come in triplets:

```text
border-success
bg-success-subtle
text-success-strong
```

Use the triplet together:

```tsx
<div className="rounded-radius border border-success bg-success-subtle p-4 text-success-strong">
  Saved successfully.
</div>
```

Do not use saturated status colors as large filled backgrounds unless the
component is intentionally designed for a strong variant.

## Shape, Spacing, And Type

Cyan UI keeps visual decisions constrained so components feel like one system.

Use `rounded-radius` for the default component radius. Use `rounded-sm`,
`rounded-md`, `rounded-lg`, and `rounded-full` only when the shape has a clear
component purpose.

Use the shared spacing scale:

```text
1, 2, 3, 4, 6, 8, 12, 16, 20, 24, 32
```

Prefer `gap-*` for spacing between children and padding for space inside a
component.

For text, prefer the shared Typography component when a page or component needs
common roles:

```tsx
import { Text } from "@/components/ui/typography/Typography";

<Text variant="h1">Account settings</Text>
<Text variant="muted">Manage profile and preferences.</Text>
```

## Theme Provider

The theme provider stores the selected theme and applies it to the document
using `data-theme`.

```tsx
import { ThemeProvider } from "@/components/providers/ThemeProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <ThemeProvider>
        <body>{children}</body>
      </ThemeProvider>
    </html>
  );
}
```

Install the theme toggle when you want a ready-made control:

```bash
cyan add theme-toggle
```

Any component that reads the theme context with `useTheme()` must be a Client
Component.

## Customizing The Theme

To make Cyan UI match a product brand, change token values rather than component
class names.

```css
@theme {
  --color-primary: #0891b2;
  --color-primary-hover: #0e7490;
  --color-primary-fg: #ffffff;
}

[data-theme="dark"] {
  --color-primary: #22d3ee;
  --color-primary-hover: #67e8f9;
  --color-primary-fg: #083344;
}
```

Components using `bg-primary` and `text-primary-fg` update automatically.

Add a new token only when a reusable design role is missing. If a value is only
needed once, it probably belongs in that component, not the global theme.

## Theme-Ready Checklist

Before shipping a component, check:

- It uses semantic tokens instead of raw colors.
- Text remains readable in light and dark mode.
- Borders and surfaces are visible without becoming noisy.
- Filled buttons use matching foreground tokens.
- Status UI uses matching semantic triplets.
- Disabled states still look disabled.
- `focus-ring-visible` is present on interactive elements.
- Popovers, drawers, dialogs, and toasts use the right z-index layer.
- Hover and active states work in both themes.
