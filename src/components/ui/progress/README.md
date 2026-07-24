# Progress Bar

A clean horizontal loading bar used to show completion status, loading states, or file upload percentages visually.

## Installation

```bash
cyan add progress
```

Manual setup:

- Copy the progress component files directly into your local components/ui directory.
- Verify your canvas background and theme token mappings match your root stylesheet config setup.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Progress } from "@/components/ui/progress";
```

## Usage

```tsx
export default function ProgressDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <Progress value={50} />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | The completion number value forced within a safe bracket boundary of 0 to 100 (e.g., 0 for empty track, 100 for completed). |
| `className` | `string` | `undefined` | Custom style layout definitions passed directly onto the outer track background rail wrapper via your cn() merge utility tool. |

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Progress.tsx`, `index.ts`

## Examples

- **Default Static Baseline:** A standard base configuration showing a fixed, non-animated metric snapshot.
- **Live Synchronization Loop:** An animated, interval-driven implementation displaying contextual text percentages paired with live loading increments.

Interactive examples: [Progress Bar documentation](/docs/component/progress).
