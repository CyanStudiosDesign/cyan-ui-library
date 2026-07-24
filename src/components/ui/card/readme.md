# Card

A content box system built with simple modules like headers, media images, and custom footer action buttons to present structured text and visuals cleanly.

## Installation

```bash
cyan add card
```

Manual setup:

- Copy the card component file into your local components/ui directory.
- Ensure you have configured your core background, surface, and border tokens inside your global CSS stylesheet.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Card } from "@/components/ui/card";
```

## Usage

```tsx
export default function CardDemo() {
  return (
    <Card size="md" variant="default">
      <CardMedia
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60"
        alt="Developer Workspace"
      />
      <CardHeader>
        <CardTitle>Web Development 101</CardTitle>
        <CardDescription>Master the fundamentals of modern frontend engineering architectures.</CardDescription>
      </CardHeader>
      <CardContent>
        Learn HTML, CSS, JavaScript, and responsive design patterns through practical step-by-step code modules.
      </CardContent>
      <CardFooter>
        <CardAction>Get Started</CardAction>
      </CardFooter>
    </Card>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Controls max-width bounds, interior element padding scales, and nested typography size layouts. |
| `variant` | `"default" \| "bordered" \| "ghost" \| "glass"` | `"default"` | Changes background styling matrices, ranging from solid sheets, minimalist outlines, clean empty borders, or translucent frosted surfaces. |
| `layout` | `"vertical" \| "horizontal"` | `"vertical"` | Changes the layout direction. Set to vertical to stack items from top to bottom, or horizontal to align media and text side-by-side. |
| `hoverEffect` | `"none" \| "lift" \| "zoom" \| "glow"` | `"none"` | Applies subtle cursor hover animations like vertical floating heights, inner zooming metrics, or edge glow borders. |
| `isPressable` | `boolean` | `false` | Turns the card body into a click target, swapping pointer cursors and turning on compression shrink feedback transitions upon touch. |
| `disabled` | `boolean` | `false` | Blocks click events, turns off hover behaviors, and overlays an opaque grayscale mask across structural contents. |
| `CardMedia.aspectRatio` | `"video" \| "square" \| "auto"` | `"video"` | Configures the fixed bounding proportions of the graphic container (16:9 widescreen, 1:1 square, or natural content bounds). |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Card.tsx`, `index.ts`

## Examples

- **Default Card Content Showcase:** Standard layout stacking media layers perfectly on top of header text layouts and footer items.
- **Interactive Pressable Frame:** Configures responsive micro-interactions introducing layout lifts alongside deep press spring feedback.
- **Glassmorphism Display Panel:** Blends frosted translucent surfaces together with ambient container outline glows.
- **Horizontal Feed Arrangement:** Swaps row alignment mechanics to sit visual media items flush alongside descriptive details.

Interactive examples: [Card documentation](/docs/component/card).
