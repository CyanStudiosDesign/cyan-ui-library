# Sticker Peel

A WebGL-powered elastic die-cut sticker (`ElasticSticker` / `StickerPeel`) with cylindrical corner peel, gloss/matte/holographic vinyl finishes, spring physics, and pointer or keyboard dragging.

## Installation

```bash
cyan ui sticker-peel
```

## Import

```tsx
import { ElasticSticker } from "@/components/animations/sticker-peel";
```

## Usage

```tsx
<ElasticSticker
  src="/stickers/cyan-ui.png"
  alt="Cyan UI Sticker"
  width={200}
  finish="holo"
/>
```

## Examples

### Snap-Back Sticker

```tsx
<ElasticSticker
  src="/stickers/cyan-ui.png"
  width={160}
  finish="gloss"
  hoverPeel={0.6}
  snapBack
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `-` | Image or SVG URL for the sticker face. |
| `width` | `number` | `300` | Sticker width in pixels. |
| `finish` | `"gloss" \| "matte" \| "holo"` | `"gloss"` | Surface vinyl shader finish. |
| `hoverPeel` | `number` | `0.5` | Corner peel depth on hover (`0–1`). |
| `elasticity` | `number` | `0.5` | Spring bounce and tilt responsiveness (`0–1`). |
| `sheen` | `number` | `0.5` | Specular / holographic intensity (`0–1`). |
| `shadow` | `number` | `0.5` | Soft drop shadow opacity (`0–1`). |
| `border` | `number` | `8` | Sticker border thickness in pixels. |
| `borderColor` | `string` | `"#ffffff"` | Sticker border color. |
| `draggable` | `boolean` | `true` | Enable pointer and keyboard dragging. |
| `snapBack` | `boolean` | `false` | Return to `defaultPosition` on release. |

## Accessibility

- Supports keyboard movement with arrow keys (`Shift` for larger steps) when `draggable` is enabled.
- Respects `prefers-reduced-motion: reduce` by disabling autoplay and idle hint animations.

## Dependencies

None (pure React and WebGL).
