# Wavy Navbar

A translucent navigation bar with a pill that stretches as it moves. Hover and
keyboard focus preview a destination. Clicking or activating it selects it.

## Installation

Copy `src/components/ui/wavy-navbar` and the three [wavy motion files](../../../motion/README.md#wavy-motion).
Use Cyan’s theme tokens and configure `@/` to resolve to `src/`.

## Import

```tsx
import { WavyNavbar } from "@/components/ui/wavy-navbar";
```

## Usage

```tsx
<WavyNavbar
  aria-label="Product views"
  defaultValue="overview"
  items={[
    { value: "overview", label: "Overview" },
    { value: "details", label: "Details" },
    { value: "compare", label: "Compare" },
    { value: "pricing", label: "Pricing" },
  ]}
/>
```

Set `href` on an item to render a real link. For route navigation, pass the
current route’s value as `value` so the pill stays in sync with navigation.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly WavyNavbarItem[]` | Required | Unique values and labels with optional links and disabled states. |
| `value` | `string` | — | Controlled selection. |
| `defaultValue` | `string` | First enabled item | Initial uncontrolled selection. |
| `onValueChange` | `(value: string, item: WavyNavbarItem) => void` | — | Runs when a new item is activated. |
| `hoverPreview` | `boolean` | `true` | Previews the hovered item until the pointer leaves. |
| `smoothness` | `number` | `0.5` | Spring response from 0 to 1. Larger values move more slowly. |
| `aria-label` | `string` | `"Navigation"` | Names the navigation landmark. |
| `className` | `string` | — | Classes applied to the nav element. |

## Accessibility

Links expose the current page with `aria-current`. Buttons expose selection
with `aria-pressed`. Tab and activate links or buttons with their native
keyboard behavior. The pill snaps to its target under reduced motion. The bar
scrolls horizontally if the items exceed its available width.

## Dependencies

React, Cyan theme tokens, and the shared wavy motion module.

## Examples

The docs playground has controls for initial selection, hover preview, and
spring smoothness. Settings are saved in the URL.
