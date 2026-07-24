# Aspect Ratio

A smart framing tool that locks images, videos, maps, or frames into a fixed proportional size so they scale smoothly without getting stretched or squeezed.

## Installation

```bash
cyan add aspect-ratio
```

Manual setup:

- Copy the aspect-ratio component file into your local components/ui directory.
- Ensure you have the cn layout utility configured in your project setup.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { AspectRatio } from "@/components/ui/aspect-ratio";
```

## Usage

```tsx
export default function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9}>
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60"
        alt="Landscape"
        className="h-full w-full object-cover"
      />
    </AspectRatio>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number` | `16 / 9` | The layout math rule written as width divided by height (like 16/9 for widescreen, 4/3 for photo look, or 1 for squares). |
| `children` | `React.ReactNode` | — | The element or image asset loaded inside the absolute container framing block. |
| `className` | `string` | `undefined` | Custom style rules passed onto the outer element frame to swap out rounded corners, tweak background colors, or toggle borders. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `AspectRatio.tsx`, `index.ts`

## Examples

- **Widescreen (16:9):** The standard modern layout ratio for video streams, hero headers, and digital screen projections.
- **Square (1:1):** Perfect proportional balancing rules built specifically for avatar frames or product grid tracks.
- **Video Embed (16:9):** An interactive video player layout showing safe framing of absolute-positioned iframes.
- **Cinema (21:9):** Ultrawide cinematic horizontal scope framing perfect for wide landscape presentations or panoramic views.

Interactive examples: [Aspect Ratio documentation](/docs/component/aspect-ratio).
