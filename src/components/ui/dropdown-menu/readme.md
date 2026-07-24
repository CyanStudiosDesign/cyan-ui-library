# Dropdown Menu

An overlay menu list that pops down from a button click. It handles complex layout features like cascading multi-level submenus, keyboard shortcut labels, and native page navigation routing.

## Installation

```bash
cyan add dropdown-menu
```

Manual setup:

- Copy the dropdown primitive sub-files directly into your local components/ui directory.
- Ensure lucide-react is installed in your setup to render the right-facing nested submenu arrow graphics.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Dropdown } from "@/components/ui/dropdown-menu";
```

## Usage

```tsx
export default function DropdownDemo() {
  return (
    <Dropdown>
      <DropdownTrigger>Open Menu</DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Settings</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Dropdown.linkComponent` | `React.ElementType` | `"a"` | Overrides native anchors with a router adapter that accepts `href`. |
| `DropdownItem.href` | `string` | — | Renders the item through the configured link component. |
| `DropdownItem.onClick` | `() => void` | — | The operations callback function executed right before the menu closes itself automatically. |
| `DropdownItem.disabled` | `boolean` | `false` | Locks down the row option selection, turning it translucent visually, changing the cursor look, and filtering out incoming click events. |
| `DropdownSub.label` | `string` | — | The row button text that acts as the entry hover point to pop out an accompanying side cascading submenu panel. |
| `DropdownTrigger.disabled` | `boolean` | `false` | Deactivates the main launch button, preventing the menu block panel from dropping down or tracking visibility changes. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `DropdownMenu.tsx`, `index.ts`

## Examples

- **Default Basic Dropdown:** A streamlined, lightweight popup overlay built for fast secondary actions.
- **Standard Configured Dropdown:** An advanced multi-tiered layout containing section text headers, horizontal division boundaries, hotkey shortcut blocks, and cascading side flyouts.

Interactive examples: [Dropdown Menu documentation](/docs/component/dropdown-menu).
