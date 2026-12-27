# Fuzzy Text

Canvas-rendered scanline displacement effect that creates a live analog static distortion and intensifies on hover.

## Installation

```bash
cyan ui fuzzy-text
```

## Import

```tsx
import { FuzzyText } from "@/components/text/fuzzy-text";
```

## Usage

```tsx
<FuzzyText fontSize={44}>404 SIGNAL</FuzzyText>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | - | Text content rendered with scanline fuzz. |
| `fontSize` | `number \| string` | `"clamp(2rem, 5vw, 4rem)"` | Font size of the canvas text. |
| `baseIntensity` | `number` | `0.16` | Baseline horizontal scanline jitter intensity. |
| `hoverIntensity` | `number` | `0.55` | Scanline jitter intensity when hovered. |
| `fuzzRange` | `number` | `28` | Maximum pixel displacement per scanline. |
| `enableHover` | `boolean` | `true` | Increases fuzz intensity on pointer hover. |

## Accessibility

Provides an `aria-label` on the canvas element and disables scanline jitter when `prefers-reduced-motion` is enabled.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `FuzzyText.tsx`, `index.ts`

## Examples

- **Default:** Hover-reactive analog scanline text.
