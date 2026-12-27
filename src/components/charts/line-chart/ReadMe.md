# Line Chart

Multi-series SVG line chart with smooth curves, dashed gridlines, and interactive crosshair readout.

## Installation

```bash
cyan ui line-chart
```

## Import

```tsx
import { LineChart } from "@/components/charts/line-chart";
```

## Usage

```tsx
<LineChart labels={labels} series={series} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` | `string[]` | - | X-axis labels. |
| `series` | `LineSeries[]` | - | Line series with `name`, `data`, and `color`. |
| `curved` | `boolean` | `true` | Smooth bezier curves vs straight segments. |
| `showDots` | `boolean` | `true` | Renders point markers. |

## Accessibility

Provides live hover crosshairs and per-series numeric readouts.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `LineChart.tsx`, `index.ts`

## Examples

- **Default:** Dual-series monthly trend line chart.
