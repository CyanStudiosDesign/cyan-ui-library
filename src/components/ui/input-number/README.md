# Input Number

A number field component equipped with convenient plus and minus buttons. It helps users change quantities or values safely by enforcing minimum and maximum limits.

## Installation

```bash
cyan add input-number
```

Manual setup:

- Copy the input-number core, variants, and control sub-files directly into your local components/ui directory.
- Verify that focus-ring-visible is configured within your global utility rules for semantic keyboard accessibility.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { InputNumber } from "@/components/ui/input-number";
```

## Usage

```tsx
import * as React from "react";
import { InputNumber } from "@/components/ui/input-number";

export default function InputNumberHorizontalDemo() {
  const [value, setValue] = React.useState(1);
  return <InputNumber value={value} onChange={setValue} type="horizontal" />;
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | The current controlled number value managed by your parent component state hook. |
| `onChange` | `(value: number) => void` | — | A callback function triggered when the value updates, passing down the freshly adjusted and bounded number. |
| `type` | `"horizontal" \| "vertical" \| "compact" \| "labeled"` | `"horizontal"` | Switches the overall design look to arrange buttons in rows, column stacks, small dense rows, or labeled text cards. |
| `min` | `number` | `0` | The lowest allowed value. Reaching this number automatically freezes the minus button and blocks lower inputs. |
| `max` | `number` | `10000` | The absolute highest allowed value. Reaching this number automatically locks down the plus button. |
| `step` | `number` | `1` | The mathematical interval amount added or subtracted from your value every time a button is clicked. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `InputNumber.tsx`, `InputNumberControls.tsx`, `InputNumberVariants.tsx`, `index.ts`

## Examples

- **Horizontal Layout:** The default row alignment placing symmetrical decrement and increment buttons directly on either side of the center text field.
- **Display Layout Shapes:** Bundled layouts displaying space-saving stacked blocks, scaled-down compact elements, and pre-labeled headers.

Interactive examples: [Input Number documentation](/docs/component/input-number).
