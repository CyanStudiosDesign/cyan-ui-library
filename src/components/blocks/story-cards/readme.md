# Story Cards

Auto-advancing story showcase card with thin segmented progress bars, pause-on-hover, and instant slide selection.

## Installation

```bash
cyan ui story-cards
```

## Import

```tsx
import { StoryCards } from "@/components/blocks/story-cards";
```

## Usage

```tsx
<StoryCards heading="What's New" items={items} />
```

## API

See the component props table in the documentation.

## Accessibility

Uses descriptive `aria-label` attributes on each story progress bar and respects `prefers-reduced-motion`.

## Dependencies

- `clsx`
- `lucide-react`
- `tailwind-merge`

## Examples

- Default
