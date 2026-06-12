---
title: Theming
description: Understand Cyan UI design tokens, light and dark themes, semantic colors, typography, spacing, and theme-aware component styling.
---

## Overview

Cyan UI uses semantic CSS variables as the foundation of its design system. Components reference tokens by purpose, allowing the same component structure to work across light and dark themes.

A component should not need to know whether the active background is white, black, blue, or another brand color. It should only know whether it needs the page canvas, an elevated surface, muted text, a primary action, or a danger state.

For example:

```tsx
<div className="bg-surface text-fg border border-border">
  Theme-aware content
</div>
```

The classes remain unchanged between themes. Only the values behind the tokens change.

## Semantic tokens

A semantic token describes the role of a value rather than its exact appearance.

Avoid:

```tsx
<div className="bg-white text-black border-gray-200">
  Hardcoded appearance
</div>
```

Prefer:

```tsx
<div className="bg-canvas text-fg border-border">
  Semantic appearance
</div>
```

The semantic version adapts automatically when the theme changes.

## Token location

The primary design tokens are defined in:

```text
src/app/globals.css
```

Tailwind CSS v4 reads values declared inside `@theme` and exposes matching utility classes.

Example:

```css
@theme {
  --color-canvas: #ffffff;
  --color-surface: #f9f9f9;
  --color-fg: #111111;
  --color-border: #e5e7eb;
}
```

These values produce utilities such as:

```text
bg-canvas
bg-surface
text-fg
border-border
```

## Background tokens

Use background tokens according to elevation and purpose.

### Canvas

```text
bg-canvas
```

Use for the outer page or application background.

### Surface

```text
bg-surface
```

Use for cards, panels, sidebars, dropdowns, and containers positioned above the canvas.

### Subtle

```text
bg-subtle
```

Use for hover states, quiet visual grouping, table row emphasis, and low-contrast fills.

### Inverse

```text
bg-inverse
```

Use when an element intentionally reverses the normal foreground and background relationship.

### Disabled

```text
bg-disabled
```

Use for disabled controls together with disabled text and border tokens.

## Foreground tokens

Foreground tokens control text and icon contrast.

### Primary foreground

```text
text-fg
```

Use for headings, primary body content, important labels, and active values.

### Muted foreground

```text
text-fg-muted
```

Use for descriptions, supporting content, metadata, and secondary labels.

### Subtle foreground

```text
text-fg-subtle
```

Use for placeholders, disabled labels, timestamps, and content that should receive minimal emphasis.

### Inverse foreground

```text
text-fg-inverse
```

Use for content rendered over inverse or strong filled backgrounds.

## Brand tokens

Primary brand tokens are intended for the highest-emphasis actions and active states.

```text
bg-primary
hover:bg-primary-hover
text-primary
border-primary
text-primary-fg
```

Secondary brand tokens are intended for supporting actions and alternative emphasis.

```text
bg-secondary
hover:bg-secondary-hover
text-secondary-fg
```

Do not assume that primary and secondary colors have the same contrast relationship in every theme. Always use the matching foreground token on filled backgrounds.

## Link tokens

Links use dedicated tokens:

```text
text-link
text-link-hover
```

Keeping links separate from primary brand actions allows brand colors to change without reducing link clarity.

## Border tokens

Use the border token that matches the control state.

### Default border

```text
border-border
```

Use for normal cards, inputs, separators, tables, and panels.

### Strong border

```text
border-border-strong
```

Use for active controls, stronger emphasis, and focused elements when appropriate.

### Disabled border

```text
border-border-disabled
```

Use with disabled controls.

## Semantic status colors

Cyan UI defines success, warning, danger, and information states.

Each state contains three related values:

- A base value for icons and accent borders.
- A subtle value for low-intensity backgrounds.
- A strong value for readable text on the subtle background.

For success:

```text
border-success
bg-success-subtle
text-success-strong
```

For warning:

```text
border-warning
bg-warning-subtle
text-warning-strong
```

For danger:

```text
border-danger
bg-danger-subtle
text-danger-strong
```

For information:

```text
border-info
bg-info-subtle
text-info-strong
```

Use the triplet together:

```tsx
<div className="rounded-md border border-success bg-success-subtle p-4 text-success-strong">
  Changes saved successfully.
</div>
```

Avoid using a saturated status color as a large background unless the component is intentionally designed as a strong filled variant.

## Light and dark themes

Light theme values are defined as the defaults inside `@theme`.

Dark theme values override only the values that need to change:

```css
[data-theme="dark"] {
  --color-canvas: #0a0a0a;
  --color-surface: #151515;
  --color-fg: #e5e5e5;
  --color-border: #2e2e36;
}
```

The dark theme is activated by setting:

```html
<html data-theme="dark">
```

Removing the attribute or setting the light theme restores the default token values.

## Theme provider

The application uses `ThemeProvider` to manage the active theme.

The provider:

- Supports `light` and `dark`.
- Reads a saved theme from `localStorage`.
- Falls back to the operating system color preference.
- Applies the theme through `document.documentElement.dataset.theme`.
- Stores future changes in `localStorage`.
- Exposes the active theme and setter through React context.

The provider file is located at:

```text
src/components/providers/ThemeProvider.tsx
```

The current public API is:

```ts
type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};
```

Wrap the application so every client component can access the theme context:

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

## Theme toggle

The Theme Toggle component reads the active theme and switches between light and dark.

```tsx
"use client";

import { useTheme } from "@/components/providers/ThemeProvider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="focus-ring-visible rounded-md border border-border p-2"
      aria-label="Toggle theme"
    >
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
```

Any component using `useTheme()` must be a Client Component and include:

```tsx
"use client";
```

## Installing theme support

Add the Theme Toggle through the CLI:

```bash
cyan add theme-toggle
```

The CLI also installs the required provider dependency.

After installation:

- Confirm the provider wraps the application.
- Confirm `globals.css` contains both light and dark token values.
- Place the Theme Toggle inside an accessible navigation or settings area.
- Test saved theme restoration after refreshing the page.

## Typography

Cyan UI uses a shared font and size scale.

Font families:

```text
font-sans
font-mono
```

Common font sizes:

```text
text-xs
text-sm
text-base
text-lg
text-xl
text-2xl
text-3xl
text-display
```

Common weights:

```text
font-normal
font-medium
font-semibold
font-bold
```

Common line heights:

```text
leading-none
leading-tight
leading-snug
leading-normal
leading-display
```

Prefer the shared Typography component when displaying common text roles:

```tsx
import { Text } from "@/components/ui/typography/Typography";

<Text variant="h1">Account settings</Text>
<Text variant="para">Manage your profile and preferences.</Text>
<Text variant="muted">Last updated two hours ago.</Text>
```

This keeps heading tags, font sizes, colors, weights, and line heights consistent.

## Spacing

Cyan UI uses a constrained spacing scale:

```text
1  → 4px
2  → 8px
3  → 12px
4  → 16px
6  → 24px
8  → 32px
12 → 48px
16 → 64px
20 → 80px
24 → 96px
32 → 128px
```

Prefer layout-level `gap` utilities for spacing between sibling elements:

```tsx
<div className="flex flex-col gap-4">
  <h2>Profile</h2>
  <p>Update your personal information.</p>
</div>
```

Use padding for internal component space:

```tsx
<div className="rounded-lg border border-border bg-surface p-6">
  Card content
</div>
```

Avoid arbitrary spacing values unless a component has a clear layout requirement that the shared scale cannot express.

## Radius and shadow

Shared radius utilities:

```text
rounded-sm
rounded-md
rounded-lg
rounded-full
```

Shared shadow utilities:

```text
shadow-none
shadow-sm
shadow-md
shadow-lg
```

Use shadows to communicate elevation, not as decoration on every component.

## Focus states

Every interactive control must have a visible keyboard focus state.

Cyan UI provides:

```text
focus-ring-visible
```

Example:

```tsx
<button className="focus-ring-visible rounded-md bg-primary px-4 py-2 text-primary-fg">
  Continue
</button>
```

The utility uses `:focus-visible`, so the ring appears for keyboard navigation without adding unnecessary outlines to every pointer click.

## Z-index

Use semantic z-index variables instead of arbitrary numbers.

Available layers include:

```text
--z-base
--z-sticky
--z-dropdown
--z-popover
--z-modal
--z-toast
```

Example:

```tsx
<nav className="sticky top-0 z-[var(--z-sticky)]">
  Navigation
</nav>
```

This prevents unrelated components from competing with random values such as `z-[9999]`.

## Customizing the theme

To customize Cyan UI:

1. Keep the token names stable.
2. Change token values in `globals.css`.
3. Define corresponding values for dark mode.
4. Test foreground and background contrast.
5. Verify semantic status colors.
6. Check hover, active, focus, and disabled states.

Example brand customization:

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

## Adding a new token

Before adding a token, determine whether an existing semantic role already fits.

Add a new token only when:

- The value represents a reusable design-system role.
- Multiple components need the same role.
- Existing tokens would communicate the wrong purpose.
- Light and dark values can be defined clearly.

Do not add a token only to avoid choosing from the existing scale.

When adding one:

1. Define the light/default value in `@theme`.
2. Add a dark override when required.
3. Document its intended use.
4. Use the token in components instead of its raw value.
5. Test contrast and interaction states.

## Theme testing checklist

Before considering a component theme-ready, verify:

- Page, surface, and nested backgrounds remain distinguishable.
- Primary and muted text remain readable.
- Borders are visible without becoming distracting.
- Filled buttons use the correct foreground token.
- Status messages use matching semantic triplets.
- Disabled controls remain identifiable.
- Focus rings remain visible.
- Modal overlays and elevated layers remain distinct.
- Skeleton loaders remain visible.
- Hover states work in both themes.
- Refreshing the page restores the saved theme.

## Common mistakes

### Hardcoded colors

Avoid:

```tsx
<div className="bg-white text-black">
```

Use:

```tsx
<div className="bg-canvas text-fg">
```

### Using muted text for essential content

Muted text is intentionally lower contrast. Use `text-fg` for important instructions, labels, and values.

### Mixing semantic states

Avoid combining an information background with danger text. Use tokens from the same semantic group.

### Removing focus indicators

Do not use `outline-none` without replacing it with an accessible focus style.

### Changing only the light theme

Every changed color role should be reviewed in dark mode. A value that works on a white canvas may have insufficient contrast on a dark surface.
