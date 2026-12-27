# Wavy Chips

Selectable filter chips with a click-triggered wavy spring pill indicator.

## Installation

Copy `src/components/ui/wavy-chips` and `src/motion/wavy.ts` into your project, or install via `cyan ui wavy-chips`.

## Import

```tsx
import { WavyChips } from "@/components/ui/wavy-chips";
```

## Usage

```tsx
import { WavyChips } from "@/components/ui/wavy-chips";

export default function Example() {
  return (
    <WavyChips
      items={[
        { value: "all", label: "All" },
        { value: "blocks", label: "Blocks" },
      ]}
    />
  );
}
```

## API

`WavyChipsProps` supports `items`, `value`, `defaultValue`, `onValueChange`, `smoothness`, and `volume`.

## Accessibility

Uses `aria-pressed` on each `<button type="button">`, `focus-ring-visible`, and respects `prefers-reduced-motion`.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Packages: `clsx`, `tailwind-merge`
- Utilities: `src/lib/cn.ts`, `src/lib/sound-engine.ts`, `src/motion/wavy.ts`

## Examples

- Default horizontal filter chips with click-only wavy spring indicator.
