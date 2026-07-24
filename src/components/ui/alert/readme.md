# Alert

A callout banner designed to highlight critical updates, quick system logs, errors, or feedback messages that demand a user's notice.

## Installation

```bash
cyan add alert
```

Manual setup:

- Install the icon library by running: npm install lucide-react
- Copy the Alert.tsx file directly into your local components/ui folder.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Alert } from "@/components/ui/alert";
```

## Usage

```tsx
export default function AlertDemo() {
  return (
    <Alert severity="info" variant="outline">
      <AlertIcon />
      <AlertTitle>
        Update notice
        <AlertDescription>
          A brand new version of this application is ready for download.
        </AlertDescription>
      </AlertTitle>
    </Alert>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `severity` | `"success" \| "info" \| "warning" \| "error"` | `"warning"` | Changes both the styling theme and matching default status graphics inside the banner. |
| `variant` | `"subtle" \| "solid" \| "outline"` | `"subtle"` | Changes the layout visuals between soft filled tones, bold solid colors, or empty transparent bodies outlined with borders. |
| `children` | `React.ReactNode` | — | The collection of sub-elements, like icons, title texts, and description paragraphs, that go inside the container. |
| `AlertIcon.icon` | `React.ComponentType<{ className?: string }>` | `undefined` | Accepts a React graphic component or asset to completely replace the built-in status badge graphics. |
| `AlertAction.onClose` | `() => void` | `undefined` | Triggers a practical close button on the right edge. Fires this custom function when clicked. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Runtime packages: `lucide-react`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Alert.tsx`, `index.ts`

## Examples

- **Visual Themes Showcase:** Shows how the component looks across different style presets.
- **Interactive Features Showcase:** Bundled examples showing dismissal systems and structural icon overrides.

Interactive examples: [Alert documentation](/docs/component/alert).
