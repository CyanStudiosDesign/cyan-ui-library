# Navigation Menu

A hover-activated compound navigation bar that reads multi-tier structure layouts to present detailed item groupings, descriptive links, and real-time active routing metrics.

## Installation

```bash
cyan add navigation-menu
```

Manual setup:

- Copy the navigation-menu layout and companion data tracking files into your components/ui directory.
- Ensure you have mapped your standard background canvas and surface overlay design variables inside your global tailwind styles.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { NavigationMenu } from "@/components/ui/navigation-menu";
```

## Usage

```tsx
<div className="w-full bg-canvas p-4 rounded-xl border border-border">
  <NavigationMenu />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `menuItems` | `Record<MenuName, MenuItem[]>` | — | A centralized key-value repository map dictionary housing the structural labels, route endpoints, and detailed descriptions for nested flyout links. |
| `menus` | `{ label: string; value: MenuName }[]` | — | The top-level root string anchor array used by the tracking logic to map out navigation triggers across the horizontal navigation flex row. |
| `activeHref` | `string` | — | Marks the matching destination as active without coupling the menu to a router. |
| `linkComponent` | `React.ElementType` | `"a"` | Overrides native anchors with a router adapter that accepts `href`. |
| `MenuItem.href` | `string` | — | The destination passed to the configured link component. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Components: `button`
- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `NavigationMenu.tsx`, `NavigationMenuData.ts`, `index.ts`

## Examples

- **Hover Flyout Navbar:** A comprehensive out-of-the-box global header layout tracking multi-tier record categories seamlessly through unified state contexts.

Interactive examples: [Navigation Menu documentation](/docs/component/navigation-menu).
