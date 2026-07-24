# Sidebar Navigation

A full presentational sidebar layout column built for application dashboards. It supports expandable sub-menu links and a global collapse toggle to switch smoothly into icon-only mode.

## Installation

```bash
cyan add sidebar
```

Manual setup:

- Copy the presentation sidebar component file directly into your components/ui directory.
- Ensure your dashboard layout depends on a valid companion context provider to supply sidebar layout status metrics safely.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Sidebar } from "@/components/ui/sidebar";
```

## Usage

```tsx
import Sidebar from "@/components/ui/sidebar";
import { SidebarProvider } from "@/components/providers/sidebar";

export default function SidebarDemo() {
  return (
    <div className="flex w-full border border-border bg-canvas rounded-xl overflow-hidden shadow-sm">
      <SidebarProvider>
        <Sidebar />
        <div className="flex-1 p-6 text-xs text-fg-muted bg-subtle/10 flex items-center justify-center">
          Toggle the header panel anchor or expand the collapsible navigation links to test interactive state interpolation.
        </div>
      </SidebarProvider>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `collapsed` | `boolean` | — | A shared visibility metric that shrinks the sidebar track down to a narrow icon channel or expands it to full size. |
| `playgroundOpen` | `boolean` | — | Controls the open status and chevron icon rotation rules for the playground multi-link subdirectory tree. |
| `modelsOpen` | `boolean` | — | Governs whether the nested platform models category (Genesis, Explorer, Quantum) links are visible. |
| `docsOpen` | `boolean` | — | Governs whether the nested documentation category walkthrough items are slides open. |
| `settingsOpen` | `boolean` | — | Governs whether the nested application configuration links (General, Billing) are slides open. |
| `linkComponent` | `React.ElementType` | `"a"` | Overrides native anchors with a router adapter that accepts `href`. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Providers: `sidebar-provider`
- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Sidebar.tsx`, `index.ts`

## Examples

- **Collapsible Shell Interactivity:** A complete navigation sidebar example setup showing expandable menu categories, animated sub-menus, and a header collapse trigger button.

Interactive examples: [Sidebar Navigation documentation](/docs/component/sidebar).
