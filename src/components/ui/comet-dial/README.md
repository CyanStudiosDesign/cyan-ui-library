# Comet Dial

An odometer-inspired rotary dial with major/minor tick marks, spring physics, flick momentum, tap bounce, and a velocity-driven comet-tail arc.

## Installation

```bash
cyan ui comet-dial
```

## Import

```tsx
import { CometDial } from "@/components/ui/comet-dial";
```

## Usage

```tsx
<CometDial defaultValue={62} />
```

## Examples

```tsx
<CometDial
  defaultValue={62}
  size={250}
  sweep={320}
  thickness={5}
  speed={25}
  momentum={1}
  tapBounce={0.2}
/>
```

## API

- `value` / `defaultValue` (`number`): Controlled or initial value (`62`).
- `size` (`number`): Diameter in px (`250`).
- `sweep` (`number`): Arc sweep in degrees (`320`).
- `thickness` (`number`): Track stroke width (`5`).
- `speed` (`number`): Spring speed (`25`).
- `momentum` (`number`): Flick momentum multiplier (`1`).
- `tapBounce` (`number`): Tap/step bounce factor (`0.2`).
- `disabled` (`boolean`): Disable interaction (`false`).
- `onChange` / `onChangeEnd`: Value change callbacks.

## Accessibility

- Uses `role="slider"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, and `aria-disabled`.
- Supports `ArrowUp`, `ArrowRight`, `ArrowDown`, `ArrowLeft`, `PageUp`, `PageDown`, `Home`, and `End`.

## Dependencies

- `clsx`
- `tailwind-merge`
- `@/motion/wavy`
