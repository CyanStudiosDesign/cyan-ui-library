# Rating

A star rating system available in two modes: an interactive full-star bar for submitting reviews, and a static half-star bar with 0.5 precision for displaying product review scores.

## Installation

```bash
cyan add rating
```

Manual setup:

- Copy the rating components directly into your local components/ui directory.
- Verify your Tailwind layers map standard palette utilities (like text-yellow-400 and text-gray-300).

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Rating } from "@/components/ui/rating";
```

## Usage

```tsx
import * as React from "react";
import { Rating } from "@/components/ui/rating";

export default function RatingDemo() {
  const [rating, setRating] = React.useState(3);

  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex flex-col items-center gap-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
        <Rating.Full value={rating} onChange={setRating} />
        <span className="text-xs font-mono text-fg-subtle">
          {rating} out of 5 stars
        </span>
      </div>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Rating.Full.value` | `number` | — | The current selected integer score showing how many stars should fill up with color. |
| `Rating.Full.onChange` | `(value: number) => void` | — | A callback function triggered when a user clicks an individual star button to update the rating. |
| `Rating.Half.value` | `number` | — | The precise float score value (like 3.5 or 4.5) used to fill and crop the partial background layout. |
| `totalStars` | `number` | `5` | The absolute maximum number of stars to display in the row grid matrix. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `RatingFull.tsx`, `RatingHalf.tsx`, `index.ts`

## Examples

- **Default Maximum Score:** Standard static baseline configuration demonstrating a fully colored 5-star metric state.
- **Interactive Form Picker:** A clickable full-star selection row linked directly to local React state hooks for submission forms.
- **Read-Only Fractional Display:** A non-interactive display metric supporting precise fractional half-star rendering profiles.

Interactive examples: [Rating documentation](/docs/component/rating).
