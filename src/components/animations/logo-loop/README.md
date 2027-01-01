# Logo Loop

A physics-driven infinite logo marquee with `line`, `wave`, `arc`, and `orbit` layouts, pointer magnification, drag-to-scrub with momentum, and smooth edge fades.

## Installation

```bash
cyan ui logo-loop
```

## Import

```tsx
import { LogoLoop } from "@/components/animations/logo-loop";
```

## Usage

```tsx
<LogoLoop
  speed={120}
  direction="left"
  layout="line"
  labels="inline"
  fadeOut
  logos={[
    { node: <Sparkles />, title: "Cyan UI" },
    { node: <Server />, title: "Harbour" },
  ]}
/>
```

## Examples

### Wave with Pointer Magnification

```tsx
<LogoLoop
  logos={logos}
  layout="wave"
  bend={0.6}
  magnify={0.4}
  labels="below"
  draggable
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `logos` | `LogoItem[]` | `-` | Logos or React nodes to loop seamlessly. |
| `speed` | `number` | `120` | Scroll speed in pixels per second. |
| `direction` | `"left" \| "right" \| "up" \| "down"` | `"left"` | Scroll direction. |
| `layout` | `"line" \| "wave" \| "arc" \| "orbit"` | `"line"` | Track geometry mode. |
| `bend` | `number` | `0.5` | Curvature strength (`-1` to `1`) for `wave`, `arc`, and `orbit`. |
| `focus` | `number` | `0` | Center lens magnification (`0` to `1`). |
| `magnify` | `number` | `0` | Pointer dock magnification (`0` to `1`). |
| `labels` | `"none" \| "inline" \| "below" \| "hover"` | `"none"` | Title display mode. |
| `pauseOnHover` | `boolean` | `true` | Pause scrolling while hovered. |
| `fadeOut` | `boolean` | `true` | Apply smooth mask fade on edges. |
| `draggable` | `boolean` | `true` | Allow pointer dragging with momentum fling. |

## Accessibility

- Respects `prefers-reduced-motion: reduce` by pausing automatic scrolling and intro animations.
- Marks duplicate copies with `aria-hidden` and `tabIndex={-1}` so screen readers and keyboard users only traverse the primary list.

## Dependencies

None (pure React and Tailwind CSS).
