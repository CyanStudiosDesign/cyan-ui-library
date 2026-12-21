# Checkbox

A form selection control that allows users to toggle binary options on or off, standalone or paired with structural descriptive labels.

## Installation

```bash
cyan add checkbox
```

Manual setup:

- Copy the checkbox component file into your local components/ui directory.
- Ensure you have matching interactive focus-visible utilities configured in your global stylesheet layout.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Checkbox } from "@/components/ui/checkbox";
```

## Usage

```tsx
export default function CheckboxDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <label htmlFor="terms" className="text-sm font-medium">
        Accept terms and conditions
      </label>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | A unique text reference matching associated accessible HTML layout labels. |
| `checked` | `boolean` | `false` | Controls the active visual toggled state of the internal check indicator icon. |
| `onChange` | `(checked: boolean) => void` | `undefined` | Callback function fired when value updates, tracking changes to check parameters. |
| `defaultChecked` | `boolean` | `false` | Sets the underlying default value parameter upon base initialization. |
| `disabled` | `boolean` | `false` | Blocks user click streams, updating visual parameters to match deactivated layout states. |
| `className` | `string` | `undefined` | Custom styling token targets injected onto the container box outline wrapper. |

| `label` | `string` | — | Optional text label beside the box. |
| `color` | `string` | — | Label and resting outline color. |
| `fillColor` | `string` | — | Checked box fill. |
| `checkColor` | `string` | — | Color of the checkmark. |
| `boxSize` | `number` | `20` | Box size in pixels. |
| `boxRadius` | `number` | `Theme radius` | Corner radius in pixels. |
| `fontSize` | `number` | — | Optional label size in pixels. |
| `bounce` | `number` | `0.2` | Amount of overshoot on the checkmark spring. |
| `strikeLag` | `number` | `0.12` | Delay before the strike, in seconds. |
| `doneOpacity` | `number` | `0.55` | Checked label opacity when it has a strike. |
| `strike` | `"left" \| "right" \| "center" \| "none"` | `"none"` | Direction of the optional label strike. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `CheckBox.tsx`, `Checkbox.module.css`, `index.ts`

## Examples

- **Card Style Selector:** An enclosed interactive card wrapper containing an aligned checkbox control block.
- **Disabled Option State:** Demonstrates a deactivated non-interactive checked layout utilizing cursor feedback constraints.
- **Standard Layout with Description:** A dual-layer typography block matching secondary helper labels neatly alongside a checkbox control target.

Interactive examples: [Checkbox documentation](/docs/component/checkbox).
