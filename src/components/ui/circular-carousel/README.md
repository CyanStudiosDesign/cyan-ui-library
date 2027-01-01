# Circular Carousel

A 3D CSS-perspective carousel with Cylinder, Orbit, Wheel, and Panorama presets, curved tile geometry, momentum dragging, depth fade, and animated captions.

## Installation

```bash
cyan ui circular-carousel
```

## Import

```tsx
import { CircularCarousel } from "@/components/ui/circular-carousel";
```

## Usage

```tsx
<div className="h-[460px] w-full">
  <CircularCarousel />
</div>
```

## Examples

```tsx
<CircularCarousel
  preset="cylinder"
  intro="rise"
  cardWidth={220}
  aspectRatio={1}
  gap={25}
  autoplay="drift"
  speed={14}
  captions
/>
```

## API

- `preset` (`"cylinder" | "orbit" | "wheel" | "panorama"`): 3D layout preset.
- `intro` (`"assemble" | "rise" | "spin" | "none"`): Entrance animation.
- `cardWidth` / `aspectRatio` / `gap` / `curve` / `tilt`: Geometry & camera controls.
- `autoplay` / `speed` / `interval` / `direction` / `snap` / `pauseOnHover`: Motion controls.
- `depthFade` / `fadeColor` / `draggable`: Visual shading and drag interaction.

## Accessibility

- Uses `role="region"` and `aria-roledescription="carousel"` with `aria-live="polite"` announcements.
- Supports `ArrowLeft` / `ArrowRight` (or `ArrowUp` / `ArrowDown` for `wheel`), `Home`, `End`, `Enter`, and `Space`.
- Respects `prefers-reduced-motion: reduce`.

## Dependencies

- Zero external dependencies.
