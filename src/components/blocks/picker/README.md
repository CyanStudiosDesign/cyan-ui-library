# Picker

An overlapping-avatar people picker block with a multi-select popover, configurable avatar overlap, and unified Web Audio sound feedback.

## Installation

Copy `src/components/blocks/picker` and `src/lib/sound-engine.ts` into your project, or install via the Cyan CLI when published.

## Import

```tsx
import { Picker } from "@/components/blocks/picker";
```

## Usage

```tsx
import { Picker } from "@/components/blocks/picker";

export default function Example() {
  return <Picker overlap={10} volume={0.6} />;
}
```

## API

`PickerProps` supports `items`, `value`, `defaultValue`, `onValueChange`, `multiple`, `overlap`, `volume`, `maxAvatars`, `avatarSize`, `placeholder`, `open`, `defaultOpen`, `onOpenChange`, `align`, `side`, and `disabled`.

## Accessibility

Uses `aria-haspopup="listbox"`, `aria-expanded`, `role="listbox"`, `role="option"`, `aria-selected`, `ArrowUp`/`ArrowDown` option navigation, and `Escape` to close and restore focus to the trigger.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Packages: `lucide-react`, `clsx`, `tailwind-merge`
- Utilities: `src/lib/cn.ts`, `src/lib/sound-engine.ts`

## Examples

- Default multi-select picker with overlapping gradient avatars and tactile sound feedback.
- Single-select picker with custom `overlap` and `volume={0}`.
