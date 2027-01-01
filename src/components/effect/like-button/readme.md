# Like Button

An odometer-rolling like button (`Like` / `LikeButton`) where only changed digits roll with carry-staggered timing, paired with `Bloom` or `Firework` burst particles.

## Installation

```bash
cyan ui like-button
```

## Import

```tsx
import { Like } from "@/components/effect/like-button";
```

## Usage

```tsx
<Like start={1299} effect="Bloom" burst={50} />
```

## Examples

### Firework Burst

```tsx
<Like start={1299} effect="Firework" burst={75} color="Ink" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `start` | `number` | `1300` | Base count before liking. |
| `effect` | `"Bloom" \| "Firework"` | `"Bloom"` | Particle burst style. |
| `burst` | `number` | `50` | Particle travel distance (`0–100`). |
| `color` | `"Red" \| "Ink" \| string` | `"Red"` | Heart and ring accent color. |
| `corner` | `number` | `22` | Pill corner radius (`0–22`). |
| `sound` | `"hush" \| "wave" \| "flux" \| "none"` | `"hush"` | Sound profile on press. |
| `volume` | `number` | `0.2` | Volume multiplier (`0–1`). |

## Accessibility

- Uses `aria-pressed` and `aria-label` with live like count.
- Respects `prefers-reduced-motion: reduce`.

## Dependencies

- `lucide-react`
- `clsx`
- `tailwind-merge`
