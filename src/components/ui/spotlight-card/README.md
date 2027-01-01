# Spotlight Card

A surface card with a pointer-tracking radial spotlight glow.

## Installation

```bash
cyan ui spotlight-card
```

## Import

```tsx
import { SpotlightCard } from "@/components/ui/spotlight-card";
```

## Usage

```tsx
<SpotlightCard>
  <h3>Feature</h3>
  <p>Description</p>
</SpotlightCard>
```

## Examples

```tsx
<SpotlightCard spotlightColor="rgba(56, 189, 248, 0.22)" spotlightSize={360}>
  <h3>Source-owned UI</h3>
  <p>Hover to reveal a smooth radial spotlight.</p>
</SpotlightCard>
```

## API

- `spotlightColor` (`string`): Radial glow CSS color.
- `spotlightSize` (`number`): Gradient diameter in px (`360`).

## Accessibility

- Uses semantic container attributes and preserves `focus-within` ring visibility.
- Hides the moving spotlight under `prefers-reduced-motion: reduce`.

## Dependencies

- `clsx`
- `tailwind-merge`
