# Radial Chart

Concentric SVG radial ring chart with animated arc sweep, interactive ring highlighting, and center metric readout.

## Installation

```bash
cyan ui radial-chart
```

## Import

```tsx
import { RadialChart } from "@/components/charts/radial-chart";
```

## Usage

```tsx
<RadialChart data={data} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `RadialChartItem[]` | - | Array of ring items with `label`, `value`, `max`, and `color`. |
| `size` | `number` | `220` | Chart dimensions in pixels. |
| `roundedCaps` | `boolean` | `true` | Uses rounded stroke caps. |
| `showCenter` | `boolean` | `true` | Shows center percentage readout. |

## Accessibility

Provides interactive hover/legend focus targets and disables arc transitions when `prefers-reduced-motion` is enabled.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `RadialChart.tsx`, `index.ts`

## Examples

- **Default:** Multi-ring activity radial chart.
