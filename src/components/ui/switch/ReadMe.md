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

| `pressAnimation` | `boolean` | `true` | Enables the thumb stretch, hover squish, and spring on toggle. |
| `label` | `string` | — | Visible label. Also accepts the existing switchText prop. |
| `onChange` | `(checked: boolean) => void` | — | Alias for onCheckedChange. |
| `trackColor` | `string` | `Theme subtle` | Track color when off. |
| `trackOnColor` | `string` | `Theme primary` | Track color when on. |
| `thumbColor` | `string` | `Theme canvas` | Thumb color when off. |
| `thumbOnColor` | `string` | `Theme primary foreground` | Thumb color when on. |
| `width` | `number` | `48` | Track width in pixels. |
| `height` | `number` | `28` | Track height in pixels. |
| `radius` | `number` | `Theme pill` | Corner radius in pixels. |
| `speed` | `number` | `50` | Higher values make the thumb settle faster. |
| `stretch` | `number` | `36` | Extra thumb width on press, as a percentage. |
| `hoverScale` | `number` | `1.035` | Track scale on hover. |
| `colorDuration` | `number` | `200` | Color transition time in milliseconds. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Switch.tsx`, `Switch.module.css`, `index.ts`

## Examples

- **System Preferences Configuration:** Standard layout showcasing group settings parameters tracking core system operational defaults.

Interactive examples: [Switch documentation](/docs/component/switch).
