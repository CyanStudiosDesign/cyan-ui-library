# Date Picker

A shadcn-inspired date picker that wraps the Cyan UI Calendar with a token-styled trigger, popover, clear action, and controlled state support.

## Installation

```bash
cyan add date-picker
```

Manual setup:

- Copy the date-picker folder into your local components/ui directory.
- Ensure the Calendar component is available because DatePicker reuses it for date selection.
- Verify global focus-ring-visible, bg-canvas, bg-surface, text-fg, and border-border tokens are present.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { DatePicker } from "@/components/ui/date-picker";
```

## Usage

```tsx
import { DatePicker } from "@/components/ui/date-picker";

export default function DatePickerDemo() {
  return <DatePicker placeholder="Select a date" />;
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` | `undefined` | Controlled selected date value. |
| `defaultValue` | `Date` | `undefined` | Initial selected date for uncontrolled usage. |
| `onChange` | `(date: Date \| undefined) => void` | `undefined` | Called when a date is selected or cleared. |
| `placeholder` | `string` | `"Pick a date"` | Trigger text displayed before a date is selected. |
| `minDate` | `Date` | `undefined` | Disables dates before this value. |
| `maxDate` | `Date` | `undefined` | Disables dates after this value. |
| `weekStartsOn` | `0 \| 1` | `0` | Controls whether weeks begin on Sunday or Monday. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Controls popover alignment relative to the trigger. |
| `closeOnSelect` | `boolean` | `false` | Closes the popover immediately after selecting a date when enabled. |
| `clearable` | `boolean` | `true` | Shows a clear button when a date is selected. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Components: `calendar`
- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `DatePicker.tsx`, `index.ts`

## Examples

- **Default Date Picker:** A compact trigger that opens the Calendar in a popover and formats the selected date.
- **Controlled Date Picker:** Use value and onChange to keep the selected date in application state.
- **Date Constraints:** Pass minDate and maxDate to restrict selection to a valid booking window.

Interactive examples: [Date Picker documentation](/docs/component/date-picker).
