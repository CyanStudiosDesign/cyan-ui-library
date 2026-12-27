# Fold Text

Staggered 3D perspective fold animation that hinges characters or words along the X-axis on hover, click, or mount.

## Installation

```bash
cyan ui fold-text
```

## Import

```tsx
import { FoldText } from "@/components/text/fold-text";
```

## Usage

```tsx
<FoldText
  text="Fold Into View"
  className="text-3xl font-bold tracking-tight text-fg"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | - | Text string to fold and unfold. |
| `foldAngle` | `number` | `78` | Rotation angle around the X-axis in degrees. |
| `duration` | `number` | `520` | Transition duration in milliseconds. |
| `stagger` | `number` | `28` | Delay between consecutive tokens in milliseconds. |
| `splitBy` | `"chars" \| "words"` | `"chars"` | Splits animation by characters or words. |
| `trigger` | `"hover" \| "click" \| "mount"` | `"hover"` | Event that triggers the fold. |

## Accessibility

Exposes `aria-label` with the full text string and hides split visual tokens from screen readers; disables 3D rotation when `prefers-reduced-motion` is enabled.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `FoldText.tsx`, `index.ts`

## Examples

- **Default:** Interactive character-level 3D fold on hover.
