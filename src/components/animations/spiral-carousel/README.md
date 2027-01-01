# Spiral Carousel

An interactive WebGL2 3D spiral showcase built with `ogl`. Supports drag, wheel, and keyboard navigation, procedural fallback artwork when no `src` is provided, and an expandable detail view on card click.

## Installation

```bash
cyan ui spiral-carousel
```

## Import

```tsx
import { SpiralCarousel } from "@/components/animations/spiral-carousel";
```

## Usage

```tsx
<SpiralCarousel
  onSelectItem={(index, item) => console.log(index, item.title)}
/>
```

## Examples

```tsx
<div className="h-[540px] w-full overflow-hidden rounded-2xl">
  <SpiralCarousel
    angleStep={43}
    rotation={180}
    distortion={3}
    lean={0.35}
    onSelectItem={(index, item) => console.log(index, item.title)}
  />
</div>
```

## API

- `items` (`SpiralItem[]`): Cards to render. Defaults to `DEFAULT_SPIRAL_ITEMS`.
- `angleStep` (`number`): Degrees between neighbouring cards (`43`).
- `rotation` (`number`): 3D twist rotation in degrees (`180`).
- `distortion` (`number`): Per-vertex curve distortion (`3`).
- `lean` (`number`): Velocity lean intensity (`0.35`).
- `actionLabel` (`string`): Detail panel CTA label (`"Explore project"`).
- `onSelectItem` (`(index, item) => void`): Fires when clicking the detail panel CTA.
- `pageControlled` (`boolean`): Sync progress externally via `onScrollSyncReady`.

## Accessibility

- Uses `role="region"` and `aria-roledescription="carousel"` with a live status announcer (`aria-live="polite"`).
- Supports keyboard navigation (`ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown` to step, `Enter` to open detail view, `Escape` to close).
- Respects `prefers-reduced-motion: reduce`.

## Dependencies

- `ogl`
- `clsx`
- `tailwind-merge`
- `@/components/blocks/glass-button`
