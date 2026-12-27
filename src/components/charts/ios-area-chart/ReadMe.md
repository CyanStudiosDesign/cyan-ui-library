# iOS Area Chart

Apple Stocks inspired smooth spline area chart with vertical gradient fill and interactive scrubbing crosshair.

## Installation

```bash
cyan ui ios-area-chart
```

## Import

```tsx
import { IosAreaChart } from "@/components/charts/ios-area-chart";
```

## Usage

```tsx
<IosAreaChart data={data} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `IosAreaChartPoint[]` | - | Series points with `label` and `value`. |
| `accentColor` | `string` | `"#22c55e"` | Line stroke and gradient fill color. |
| `curved` | `boolean` | `true` | Smooth spline vs straight lines. |
| `showDots` | `boolean` | `false` | Displays point markers. |

## Accessibility

Provides live hover crosshairs and delta value readouts.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `IosAreaChart.tsx`, `index.ts`

## Examples

- **Default:** Intraday price-style spline area chart.
