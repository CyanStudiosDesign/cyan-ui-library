# Card Swap

A stacked 3D card deck that cycles the front card to the back on an interval, click, or keyboard arrow.

## Installation

```bash
cyan ui card-swap
```

## Import

```tsx
import { CardSwap } from "@/components/ui/card-swap";
```

## Usage

```tsx
<CardSwap>
  <div>Card 1</div>
  <div>Card 2</div>
</CardSwap>
```

## Examples

```tsx
<CardSwap cardDistance={42} verticalDistance={26} delay={4000}>
  <div className="p-6">Design Systems</div>
  <div className="p-6">Harbour Backend</div>
</CardSwap>
```

## API

- `cardDistance` (`number`): Horizontal offset in px (`42`).
- `verticalDistance` (`number`): Vertical offset in px (`26`).
- `delay` (`number`): Interval in ms (`4000`).
- `pauseOnHover` (`boolean`): Pause on hover (`true`).

## Accessibility

- Uses `role="region"` and `aria-roledescription="carousel"`.
- Supports `ArrowRight`, `ArrowDown`, and `Space` to advance.

## Dependencies

- `clsx`
- `tailwind-merge`
