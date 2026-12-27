# Depth Carousel

3D perspective depth carousel that stacks slides along the Z-axis with smooth tilt, drag gestures, and keyboard navigation.

## Installation

```bash
cyan ui depth-carousel
```

## Import

```tsx
import { DepthCarousel } from "@/components/ui/depth-carousel";
```

## Usage

```tsx
<DepthCarousel items={slides} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DepthCarouselItem[]` | - | Slide objects with `id`, `title`, `badge`, `subtitle`, and optional `content`. |
| `initialIndex` | `number` | `0` | Initial active slide index. |
| `autoPlay` | `boolean` | `false` | Automatically advances slides on an interval. |
| `interval` | `number` | `3500` | Auto-play interval in milliseconds. |
| `loop` | `boolean` | `true` | Wraps around seamlessly between ends. |
| `showControls` | `boolean` | `true` | Shows previous and next buttons. |
| `showIndicators` | `boolean` | `true` | Shows pagination indicator dots. |

## Accessibility

Supports `ArrowLeft` / `ArrowRight` keyboard navigation, `aria-roledescription="carousel"`, and accessible button labels; disables slide transition durations when `prefers-reduced-motion` is enabled.

## Dependencies

- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Source files: `DepthCarousel.tsx`, `index.ts`

## Examples

- **Default:** Interactive 3D depth-stacked card carousel.
