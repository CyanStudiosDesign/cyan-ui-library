# Color Picker

An accessible color picker with a 2D saturation and brightness plane, hue slider, optional screen EyeDropper, editable hex input, and preset swatches.

## Installation

```bash
cyan ui color-picker
```

## Import

```tsx
import { ColorPicker } from "@/components/ui/color-picker";
```

## Usage

```tsx
const [color, setColor] = useState("#38bdf8");

<ColorPicker label="Accent Color" value={color} onChange={setColor} />
```

## Examples

### Inline Picker

Render the picker panel directly without a popover trigger.

```tsx
<ColorPicker variant="inline" defaultValue="#a855f7" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `-` | Controlled hex color value. |
| `defaultValue` | `string` | `"#38bdf8"` | Initial hex color for uncontrolled mode. |
| `onChange` | `(color: string) => void` | `-` | Callback fired when the color changes. |
| `label` | `string` | `-` | Optional label displayed above the picker. |
| `variant` | `"popover" \| "inline"` | `"popover"` | Display as a floating popover or inline panel. |
| `swatches` | `string[]` | `DEFAULT_COLOR_SWATCHES` | Preset hex swatches. |
| `showSwatches` | `boolean` | `true` | Show preset swatches. |
| `showHexInput` | `boolean` | `true` | Show the editable hex input row. |
| `size` | `"sm" \| "md"` | `"md"` | Trigger button size in popover mode. |
| `disabled` | `boolean` | `false` | Disable all interactions. |

## Accessibility

- Both the 2D saturation/brightness plane and the hue slider expose `role="slider"` with full keyboard arrow support (`Shift` for larger steps).
- Popover mode supports `Escape` and outside-pointer dismissal.

## Dependencies

- `lucide-react`
- `clsx`
- `tailwind-merge`
