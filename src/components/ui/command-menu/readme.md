# Command Menu

A smart command search bar popover that opens with a keyboard shortcut. It filters items instantly using extra search words and features cleanly divided shortcut menus.

## Installation

```bash
cyan add command-menu
```

Manual setup:

- Copy the command component files directly into your local components/ui directory.
- Ensure lucide-react is installed in your setup to display the loupe search glass icon.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Command } from "@/components/ui/command-menu";
```

## Usage

```tsx
export default function CommandDemo() {
  return (
    <Command enableGlobalShortcut={true}>
      <CommandTrigger>Search Dashboard... (⌘K)</CommandTrigger>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandGroup heading="Quick Access">
          <CommandItem keywords={["home", "main"]} onSelect={() => window.location.href = "/dashboard"}>
            Go to Dashboard
            <CommandShortcut>⌘D</CommandShortcut>
          </CommandItem>
          <CommandItem keywords={["account", "billing"]} onSelect={() => window.location.href = "/settings"}>
            Manage Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandEmpty>No workspace commands match your criteria.</CommandEmpty>
      </CommandList>
    </Command>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Manually forces the command search modal panel overlay to open or close when tying visibility to custom state triggers. |
| `onOpenChange` | `(open: boolean) => void` | — | A callback event function that signals when the menu wants to close (like clicking outside the popup frame or tapping the Escape key). |
| `enableGlobalShortcut` | `boolean` | `false` | When turned on, activates a global keyboard listener so users can hit Cmd+K or Ctrl+K anywhere on the page to toggle the modal. |
| `className` | `string` | `undefined` | Adds custom classes to the command panel so projects can adjust width, surface, or border treatment without editing component internals. |
| `overlayClassName` | `string` | `undefined` | Adds custom classes to the full-screen overlay behind the command panel. |
| `CommandItem.keywords` | `string[]` | `[]` | Extra hidden lookup words associated with an option row. For example, adding 'home' enables typing 'home' to quickly find a row named 'Dashboard'. |
| `CommandItem.value` | `string` | `undefined` | Plain text used for filtering when a command item has rich JSX content. |
| `CommandItem.icon` | `React.ReactNode` | `undefined` | Optional icon rendered in the standard item icon slot. |
| `CommandItem.shortcut` | `React.ReactNode` | `undefined` | Optional shortcut label rendered at the end of the item. |
| `CommandItem.onSelect` | `() => void` | — | The custom operation function that executes immediately when a user clicks or taps that row item. |
| `CommandItem.disabled` | `boolean` | `false` | Locks down the row button, graying it out visually, turning off hover states, and blocking mouse selection clicks. |
| `CommandGroup.heading` | `string` | — | The category title string text written in small capital letters directly above a block group of choices. It hides automatically while filtering. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `CommandMenu.tsx`, `index.ts`

## Examples

- **Master Command Menu:** A comprehensive control panel organizing quick actions, navigation links, and preference configurations.
- **Productivity Actions Hub:** An administrative layout centered around utility triggers, database backups, and data stream exports.
- **Controlled Override Selector:** A state-driven layout example demonstrating visibility control using custom outer trigger buttons.

Interactive examples: [Command Menu documentation](/docs/component/command-menu).
