# Drift Wall

A 3D-tilted drifting photo wall with alternating vertical column motion, pointer-follow parallax, radial edge dissolve, and Z-axis tile lift on hover or focus.

## Installation

```bash
cyan ui drift-wall
```

## Import

```tsx
import { DriftWall } from "@/components/blocks/drift-wall";
```

## Usage

```tsx
<div className="h-[440px] w-full overflow-hidden">
  <DriftWall
    columns={5}
    tileWidth={200}
    tileHeight={132}
    speed={42}
    tilt={16}
    turn={-14}
  />
</div>
```

## Examples

### Custom Tiles

Pass an array of `{ image, title?, href? }` items to render your own gallery or portfolio links.

```tsx
<div className="h-[440px] w-full overflow-hidden">
  <DriftWall
    items={[
      { image: "/shots/one.jpg", title: "Project One", href: "https://example.com" },
      { image: "/shots/two.jpg", title: "Project Two" },
    ]}
    columns={4}
    grayscale
  />
</div>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DriftWallItem[]` | `15 demo tiles` | Tiles to display (`{ image, title?, href? }`). |
| `columns` | `number` | `5` | Number of drifting columns. |
| `tileWidth` | `number` | `200` | Width of each tile in pixels. |
| `tileHeight` | `number` | `132` | Height of each tile in pixels. |
| `gap` | `number` | `18` | Spacing between tiles and columns in pixels. |
| `radius` | `number` | `14` | Corner radius of each tile in pixels. |
| `tilt` | `number` | `16` | Perspective pitch of the wall (`rotateX`, degrees). |
| `turn` | `number` | `-14` | Perspective yaw of the wall (`rotateY`, degrees). |
| `roll` | `number` | `0` | In-plane rotation of the wall (`rotateZ`, degrees). |
| `perspective` | `number` | `1200` | Perspective distance in pixels. |
| `depth` | `number` | `120` | How far the wall sits back in pixels. |
| `speed` | `number` | `42` | Base drift speed in pixels per second. |
| `direction` | `"up" \| "down"` | `"up"` | Primary drift direction; columns alternate around it. |
| `variance` | `number` | `0.45` | How much column speeds differ (`0–1`). |
| `parallax` | `number` | `0.6` | Pointer-follow tilt strength (`0` disables it). |
| `pauseOnHover` | `boolean` | `false` | Pause the wall while the pointer is over it. |
| `lift` | `number` | `64` | How far a hovered tile lifts toward the viewer in pixels. |
| `fade` | `number` | `0.6` | Strength of the edge and depth dissolve (`0–1`). |
| `dim` | `number` | `0.55` | Resting opacity of unhovered tiles (`0–1`). |
| `grayscale` | `boolean` | `false` | Desaturate resting tiles; hover restores colour. |
| `overlayColor` | `string` | `"#060010"` | Tint laid over resting tiles, cleared on hover. |

## Accessibility

- Respects `prefers-reduced-motion: reduce` by disabling automatic column drift and pointer parallax.
- Non-link tiles expose `tabIndex={0}` and `role="button"` with keyboard focus lift styles.

## Dependencies

None (pure React and Tailwind CSS).
