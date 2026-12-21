# Toast

A temporary notification popup block used to float global feedback status messages near the edge of the window frame, with optional action controls and stacked overlay states.

## Installation

```bash
cyan add toast
```

Manual setup:

- Copy the toast presentation and visibility control files directly into your local components/ui/toast directory.
- Ensure your global design system variables define elevated overlay shadows, semantic z-index layers, and inverted text colors properly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Toast } from "@/components/ui/toast";
```

## Usage

```tsx
import ToastVisibility from "@/components/ui/toast/ToastVisibility";

export default function ToastDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <ToastVisibility />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Toast.toastMessage` | `string` | — | The primary feedback text string displayed clearly inside the floating notification surface. |
| `Toast.toastDescription` | `string` | — | Optional secondary line shown below the primary feedback message. |
| `Toast.actionLabel` | `string` | — | Optional label for the action button rendered on the right side of the toast. |
| `Toast.stackIndex` | `number` | — | Controls the visual offset and layering when multiple toasts are rendered as an overlay stack. |

| `swipeToDismiss` | `boolean` | `true` | Allows the leading toast to dismiss with a sideways or upward swipe, or Escape. |
| `onDismiss` | `() => void` | — | Runs after the swipe exit. Remove that toast from your queue here. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Toast.tsx`, `ToastVisibility.tsx`, `index.ts`

## Examples

- **Self-Contained Uncontrolled Trigger:** A plug-and-play notification setup containing its own internal queue, auto-dismiss timers, and stacked overlay presentation.
- **Programmatic Controlled Framework:** Demonstrates how to manually track visibility timers and dispatch messages programmatically from state variables.

Interactive examples: [Toast documentation](/docs/component/toast).
