# Carousel

A flexible slide presentation system that handles swipe and click translations, supporting variable items per view, custom indicators, and smooth autoplay cycling frames.

## Installation

```bash
cyan add carousel
```

Manual setup:

- Copy the carousel component files directly into your local components/ui directory.
- Ensure you have your layout utility configuration initialized for absolute tracker slide flows.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Carousel } from "@/components/ui/carousel";
```

## Usage

```tsx
export default function CarouselDemo() {
  const slides = [
    <div key="1" className="h-64 bg-primary/10 text-primary flex items-center justify-center font-bold text-xl rounded-xl">Slide 1</div>,
    <div key="2" className="h-64 bg-info/10 text-info flex items-center justify-center font-bold text-xl rounded-xl">Slide 2</div>,
    <div key="3" className="h-64 bg-success/10 text-success flex items-center justify-center font-bold text-xl rounded-xl">Slide 3</div>
  ];

  return (
    <Carousel
      slides={slides}
      navStyle="outside"
      indicator="dots"
    />
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slides` | `React.ReactNode[]` | — | An array of elements or image nodes mapped directly onto individual container sliding tracks. |
| `perView` | `number` | `1` | Configures how many slides display concurrently inside the primary window framework layout. |
| `scrollBy` | `number` | `1` | Controls the steps advanced upon trigger clicks (e.g., jump 3 elements forward at a time). |
| `gap` | `number` | `0` | Sets the pixel gutter clearance space separating structural layout slide nodes. |
| `navStyle` | `"none" \| "inside" \| "outside"` | `"outside"` | Changes where control arrows are placed. Use inside to float overlays, outside to pad borders, or none to deactivate. |
| `indicator` | `"none" \| "dots" \| "numbers" \| "progress"` | `"dots"` | Sets the style of the index tracking nodes at the base of the carousel box frame. |
| `autoplay` | `boolean` | `false` | When turned on, cyclically shifts active slider views forward automatically without user intervention. |
| `interval` | `number` | `3000` | The timeline millisecond buffer delay used between automated slide transition cycles. |

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Carousel.tsx`, `index.ts`

## Examples

- **Default Outside Controls Layout:** Standard slide rendering configuration featuring external navigation arrow sets paired with bottom status dots.
- **Multi-Item Grid Track:** Displays multiple slide cards inside the viewport tracks concurrently, advancing in custom batches.
- **Inline Media Gallery:** Overlays clean visual pointer overlays directly inside asset bounds while hiding bottom indicator tags.
- **Autoplay Announcement Banner:** Auto-cycling presentation block tracking without navigation elements, featuring a linear progress timeline bar.

Interactive examples: [Carousel documentation](/docs/component/carousel).
