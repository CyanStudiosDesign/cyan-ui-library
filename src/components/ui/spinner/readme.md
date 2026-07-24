# Spinner

An animated loading indicator built with crisp vector SVGs. It supports text label pairs, variable rotation velocities, customizable stroke thicknesses, and custom icon overrides.

## Installation

```bash
cyan add spinner
```

Manual setup:

- Copy the spinner component file directly into your local components/ui directory.
- Ensure your Tailwind layers preset configs support custom dynamic arbitrary animation utilities smoothly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Spinner } from "@/components/ui/spinner";
```

## Usage

```tsx
import Spinner from "@/components/ui/spinner";

export default function SpinnerDemo() {
  return (
    <div className="flex items-center justify-center p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xs mx-auto">
      <Spinner size="lg" label="Syncing database cores..." />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Alters the spatial pixel height and width bounds of the loading circle. Accepts structured system presets or explicit numeric coordinates. |
| `thickness` | `number \| "sm" \| "md" \| "lg" \| "xl"` | `"md"` | Dictates the stroke width profile of the rendered graphic tracks, supporting ultra-fine lines or heavyweight indicators. |
| `speed` | `"normal" \| "medium" \| "fast"` | `"normal"` | Adjusts the underlying CSS rotation transition timeline framework to spin lines fast or keep a normal pace. |
| `label` | `string` | — | An optional side info text string placed beside the progress track, announcing current actions to users explicitly. |
| `icon` | `React.ReactNode` | — | Pass a custom element or third-party vector node structure here to replace the default lines while seamlessly maintaining size and speed properties. |
| `color` | `string` | `"currentColor"` | Sets the vector path fill hex rule or literal name string, defaulting to absorb your wrapper layout theme colors safely. |

## Accessibility

Respect `prefers-reduced-motion` for non-essential animation. Keep the final content readable when animation is disabled, and avoid using motion as the only way to communicate state.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `Spinner.tsx`, `index.ts`

## Examples

- **Loading State Layouts:** Bundled layouts displaying standard text-labeled loading lines beside a custom structural vector icon override.
- **Sizing Scale Configurations:** Examples of varied preset loading ring footprints collected together inside one group wrapper.

Interactive examples: [Spinner documentation](/docs/component/spinner).
