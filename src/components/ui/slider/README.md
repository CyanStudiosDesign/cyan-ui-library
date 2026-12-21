# Slider

A single-value slider with a bar track and a wake that responds to drag speed.

## Installation

Copy `src/components/ui/slider` into your project and use Cyan's theme tokens
from `src/app/globals.css`.

## Import

```tsx
import { Slider } from "@/components/ui/slider";
```

## Usage

```tsx
<Slider ariaLabel="Volume" defaultValue={54} showValue />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | `—` | Controlled value. |
| `defaultValue` | `number` | `50` | Initial uncontrolled value. |
| `onChange` | `(value: number) => void` | `—` | Called on each new snapped value from pointer or keyboard input. |
| `min` | `number` | `0` | Lowest value. |
| `max` | `number` | `100` | Upper limit for the snapping grid. |
| `step` | `number` | `1` | Snapping increment. Larger steps pulse the wake at each notch. |
| `bars` | `number` | `32` | Number of bars in the track. |
| `height` | `number` | `56` | Maximum bar height in pixels. |
| `restHeight` | `number` | `12` | Resting bar height in pixels. |
| `gap` | `number` | `4` | Gap between bars in pixels, reduced when space is tight. |
| `fillColor` | `string` | `var(--color-fg)` | Color of lit bars. |
| `trackColor` | `string` | `var(--color-border)` | Color of unlit bars. |
| `crestColor` | `string` | `""` | Optional tint that blends into the raised bars as they lift. |
| `sensitivity` | `number` | `1` | How strongly drag speed raises the wake. |
| `reach` | `number` | `6` | Half-width of the wake at full speed, in bars. |
| `skew` | `number` | `0.6` | Makes the wake wider behind the drag. Zero is symmetric. |
| `glide` | `number` | `0.3` | How long the fill takes to settle, in seconds. |
| `smoothing` | `number` | `100` | Velocity smoothing in milliseconds. |
| `showValue` | `boolean` | `false` | Shows a fixed-width readout beside the track. |
| `formatValue` | `(value: number) => string` | `—` | Formats the readout and the value announced to assistive technology. |
| `disabled` | `boolean` | `false` | Dims the slider and disables interaction. |
| `ariaLabel` | `string` | `"Value"` | Accessible name for the slider. |
| `className` | `string` | `""` | Classes applied to the slider root. |
| `id` | `string` | `—` | ID of the range input, for associating an external label. |

## Accessibility

The native range input supports arrow keys, Home, and End. Give it an
accessible name with `ariaLabel` and use `formatValue` for values with
units. With reduced motion enabled, the bars stay at their resting height.

## Dependencies

React, CSS modules, and Cyan's theme tokens.

## Examples

Try the standalone Slider preview or adjust values with it in Key Reveal's
Customize panel.
