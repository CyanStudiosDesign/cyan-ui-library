# Tabs

A keyboard-accessible tab system for switching between related panels without leaving the current page context.

## Installation

```bash
cyan add tabs
```

Manual setup:

- Copy the tabs folder into your local components/ui directory.
- Ensure focus-ring-visible and the global color/radius tokens are available in globals.css.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Tabs } from "@/components/ui/tabs";
```

## Usage

```tsx
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      <TabsContent value="account">Manage account details.</TabsContent>
      <TabsContent value="billing">Review billing settings.</TabsContent>
      <TabsContent value="settings">Tune workspace preferences.</TabsContent>
    </Tabs>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `undefined` | Controlled selected tab value. Pair with onValueChange for external state. |
| `defaultValue` | `string` | `undefined` | Initial tab value for uncontrolled usage. |
| `onValueChange` | `(value: string) => void` | `undefined` | Called whenever a trigger activates a new tab value. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Controls layout direction and the arrow keys used for keyboard navigation. |
| `activationMode` | `"automatic" \| "manual"` | `"automatic"` | Controls whether focused tabs activate immediately or require Enter/Space. |
| `forceMount` | `boolean` | `false` | TabsContent prop that keeps inactive panels mounted while hidden. |
| `className` | `string` | `undefined` | Appends custom classes to each compound component. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Tabs.tsx`, `index.ts`

## Examples

- **Default Tabs:** A horizontal tab group with automatic activation, semantic tab roles, and token-based panel styling.
- **Vertical Tabs:** Use vertical orientation for settings pages, inspectors, and dense control panels.
- **Manual Activation:** In manual mode, arrow keys move focus and Enter or Space activates the focused tab.

Interactive examples: [Tabs documentation](/docs/component/tabs).
