# Marquee

An infinite looping scrolling ribbon component used to draw animated announcement text banners, brand logo walls, or product tickers across the page window smoothly.

## Installation

```bash
cyan add marquee
```

Manual setup:

- Copy the marquee component file directly into your local components/ui directory.
- Ensure you have mapped your background and surface text design variables cleanly within your global style sheet setup.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Marquee } from "@/components/ui/marquee";
```

## Usage

```tsx
import Marquee from "@/components/ui/marquee";

export default function MarqueeDemo() {
  return (
    <Marquee speed={1.5} gap={48} className="bg-surface border-y border-border py-6">
      <span className="text-xl font-bold uppercase tracking-wider text-fg">Infinite Scrolling Strip</span>
    </Marquee>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `"left" \| "right"` | `"left"` | Controls whether the ribbon elements stream towards the left side or float towards the right side of the screen viewport. |
| `speed` | `number` | `1` | The pixel displacement stride added per frame. Higher numbers make the banner loop zip by faster. |
| `angle` | `number` | `0` | Rotates the entire banner bar container in degrees (such as -4 or 4) to produce slanting stylistic layouts. |
| `gap` | `number` | `0` | The internal layout gutter spacing (in pixels) injected between repeated content groups inside the track. |
| `reverseOnScroll` | `boolean` | `false` | When active, listens to the user's mouse scroll direction. Scrolling up flips the streaming trajectory path automatically. |
| `pauseOnHover` | `boolean` | `false` | Freezes the loop animation movement temporarily whenever a user hovers their mouse pointer over the ribbon path. |
| `respectReducedMotion` | `boolean` | `true` | When checked, halts loop transitions entirely for users who have enabled reduced motion options inside their operating system settings. |

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `Marquee.tsx`, `index.ts`

## Examples

- **Motion Layout Configurations:** Bundled layouts displaying flat horizontal scrolling ribbons alongside angled scroll-reactive display choices.
- **Flow Alignment Directions:** Examples covering opposite streaming alignment directions in one clustered block.

Interactive examples: [Marquee documentation](/docs/component/marquee).
