# Switch

A self-contained toggle button that flips between on and off selections with a smooth sliding animation, perfect for handling form settings or binary configurations.

## Installation

```bash
cyan add switch
```

Manual setup:

- Copy the switch component file directly into your local components/ui directory.
- Verify that your layout configuration supports focus-ring-visible utility rules to secure native keyboard accessibility paths.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Switch } from "@/components/ui/switch";
```

## Usage

```tsx
export default function SwitchDemo() {
  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col gap-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2 block text-center">
          System Preferences
        </span>
        <Switch switchText="Dark Mode Option" />
        <Switch switchText="Enable Real-Time Logs" />
        <Switch switchText="Auto-Save Drafts" />
      </div>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `switchText` | `string` | — | The description text label displayed immediately to the right of the sliding button switch. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Switch.tsx`, `index.ts`

## Examples

- **System Preferences Configuration:** Standard layout showcasing group settings parameters tracking core system operational defaults.

Interactive examples: [Switch documentation](/docs/component/switch).
