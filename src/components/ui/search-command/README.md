# Search Command

A reusable keyboard-first search dialog with grouped results, instant filtering, and accessible arrow-key navigation.

## Installation

```bash
cyan add search-command
```

Manual setup:

- Copy SearchCommand.tsx into your components/ui/search-command directory.
- Pass your searchable records and handle selection with navigation or an application action.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { SearchCommand } from "@/components/ui/search-command";
```

## Usage

```tsx
import { useRouter } from "next/navigation";
import SearchCommand from "@/components/ui/search-command/SearchCommand";

const items = [
  {
    id: "introduction",
    label: "Introduction",
    description: "Learn the core ideas behind the library.",
    group: "Documentation",
    href: "/docs/introduction",
    keywords: ["start", "overview"],
  },
  {
    id: "button",
    label: "Button",
    description: "Actions, links, and interactive controls.",
    group: "Components",
    href: "/docs/component/button",
    keywords: ["action", "control"],
  },
];

export default function SearchExample() {
  const router = useRouter();

  return (
    <SearchCommand
      items={items}
      shortcut="/"
      triggerLabel="Search documentation"
      onSelect={(item) => item.href && router.push(item.href)}
    />
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `SearchCommandItem[]` | — | The searchable records displayed inside the result list. |
| `onSelect` | `(item: SearchCommandItem) => void` | — | Runs when a result is selected by click or keyboard. |
| `shortcut` | `string \| false` | `"/"` | The global key that opens search, or false to disable it. |
| `placeholder` | `string` | `"Search documentation..."` | Placeholder displayed in the search input. |
| `emptyMessage` | `string` | `"No results found."` | Message displayed when no records match the query. |
| `trigger` | `ReactNode` | — | Custom content rendered inside the search trigger button. |
| `triggerClassName` | `string` | — | Tailwind classes applied to the trigger button. |
| `panelClassName` | `string` | — | Tailwind classes applied to the dialog panel. |
| `overlayClassName` | `string` | — | Tailwind classes applied to the full-screen overlay. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `SearchCommand.tsx`, `index.ts`

## Examples

- **Documentation Search:** Open from the trigger, filter grouped records, then select with the mouse or keyboard.

Interactive examples: [Search Command documentation](/docs/component/search-command).
