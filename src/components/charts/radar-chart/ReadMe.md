# Radar Chart

Multi-axis spider/radar polygon chart with concentric web rings, multi-series overlays, and interactive vertex hover.

## Installation

```bash
cyan ui radar-chart
```

## Import

```tsx
import { RadarChart } from "@/components/charts/radar-chart";
```

## Usage

```tsx
<RadarChart axes={axes} series={series} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `axes` | `string[]` | - | Axis spoke labels. |
| `series` | `RadarSeries[]` | - | Series polygons with `name`, `values`, and `color`. |
| `gridRings` | `number` | `4` | Concentric web ring count. |
| `showDots` | `boolean` | `true` | Shows vertex dots. |

## Accessibility

Highlights active axis labels and shows per-series values in the legend on vertex hover.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `RadarChart.tsx`, `index.ts`

## Examples

- **Default:** Two-series 6-axis radar comparison.
