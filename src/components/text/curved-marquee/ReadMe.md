# Curved Marquee

Flowing text along configurable SVG curves including waves, circles, arches, infinity loops, and crossed ribbons with drag and scroll momentum.

## Installation

```bash
cyan ui curved-marquee
```

## Import

```tsx
import { CurvedMarquee } from "@/components/text/curved-marquee";
```

## Usage

```tsx
<CurvedMarquee
  text="Cyan ✦ UI"
  shape="wave"
  curviness={36}
  speed={90}
  draggable
  className="text-fg"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `"React ✦ Bits"` | Phrase repeated along the curve. |
| `shape` | `"wave" \| "circle" \| "infinity" \| "arch" \| "line"` | `"wave"` | Built-in curve shape. |
| `speed` | `number` | `90` | Travel speed along the path in units per second. |
| `curviness` | `number` | `90` | Wave amplitude or closed-shape radius. |
| `cross` | `boolean` | `false` | Adds a crossing band running in the opposite direction. |
| `draggable` | `boolean` | `false` | Enables drag scrubbing with momentum. |

## Accessibility

Respects `prefers-reduced-motion` by pausing continuous path scrolling and provides an `aria-label` on the SVG container.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `CurvedMarquee.tsx`, `index.ts`

## Examples

- **Default:** Flowing wave marquee with drag momentum enabled.
