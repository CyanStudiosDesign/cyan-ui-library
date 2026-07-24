# Range Slider

An interactive track slider supporting single values or double-ended range boundaries. It features automated step snapping, mobile touch swipe support, and built-in handle overlap collision tracking.

## Installation

```bash
cyan add range-slider
```

Manual setup:

- Copy the range-slider component file directly into your local components/ui directory.
- Verify that your global CSS setup exposes your core color variables (such as var(--color-primary)) correctly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { RangeSlider } from "@/components/ui/range-slider";
```

## Usage

```tsx
import { RangeSlider, RangeSliderContent, RangeSliderThumb } from "@/components/ui/range-slider";

export default function SliderDemo() {
  return (
    <RangeSlider min={0} max={100} defaultValue={[40]}>
      <RangeSliderContent />
      <RangeSliderThumb index={0} />
    </RangeSlider>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `number` | `0` | The absolute lowest value possible, matching the far left edge boundary of the slider track. |
| `max` | `number` | `100` | The highest possible threshold value, locking coordinates to the maximum rightmost point. |
| `step` | `number` | `1` | The incremental numerical bracket snap constraint used to round cursor dragging coordinates to clean values. |
| `defaultValue` | `number[]` | `[20, 80]` | An array tracking starting points. Passing one index renders a single thumb slider, while a two-item array instantiates a range slider. |
| `colorScheme` | `string` | `"var(--color-primary)"` | The color rule applied across the active filled track area and the circular outline rings of the thumbs. |
| `disabled` | `boolean` | `false` | Locks down adjustments, ignores clicks, turns off hover feedback transitions, and dims the entire component with an opacity overlay mask. |
| `onChange` | `(values: number[]) => void` | — | A callback function triggered immediately upon dragging or tracking adjustments, returning an updated array containing the fresh number parameters. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `RangeSlider.tsx`, `index.ts`

## Examples

- **Single Handle Control:** The classic horizontal track containing a single adjustment knob, ideal for general metrics like audio volume levels or lighting adjustments.
- **Interval Bounds & Sliders:** Bundled layouts displaying standard linear single-knob pickers alongside a double-ended price bracket selector configuration.

Interactive examples: [Range Slider documentation](/docs/component/range-slider).
