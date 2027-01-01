# Metallic Paint

A WebGL liquid chrome and metallic refraction shader rendered over typography, logos, or image masks.

## Installation

```bash
cyan ui metallic-paint
```

## Import

```tsx
import { MetallicPaint } from "@/components/animations/metallic-paint";
```

## Usage

```tsx
<MetallicPaint label="CYAN" />
```

## Examples

```tsx
<MetallicPaint label="CYAN" speed={0.6} patternScale={2.4} edge={1} liquid={0.35} />
```

## API

- `label` (`string`): Text rendered into the mask.
- `imageSrc` (`string`): Optional PNG/SVG mask URL.
- `speed` (`number`): Flow speed (`0.6`).
- `patternScale` (`number`): Chrome band scale (`2.4`).
- `edge` (`number`): Edge specular sharpness (`1`).
- `liquid` (`number`): Wave distortion intensity (`0.35`).

## Accessibility

- Pauses shader time progression under `prefers-reduced-motion: reduce`.

## Dependencies

- `clsx`
- `tailwind-merge`
