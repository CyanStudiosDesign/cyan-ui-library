# iOS Bar Chart

Apple Screen Time / Health inspired pill bar chart with dashed average line and interactive bar focus.

## Installation

```bash
cyan ui ios-bar-chart
```

## Import

```tsx
import { IosBarChart } from "@/components/charts/ios-bar-chart";
```

## Usage

```tsx
<IosBarChart data={data} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `IosBarChartItem[]` | - | Bars with `label` and `value`. |
| `unit` | `string` | `"m"` | Metric unit suffix. |
| `accentColor` | `string` | `"#0ea5e9"` | Fill color of the pill bars. |
| `showAverage` | `boolean` | `true` | Shows dashed average reference line. |

## Accessibility

Each bar is a keyboard-focusable button with live readout updates on hover or selection.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `IosBarChart.tsx`, `index.ts`

## Examples

- **Default:** 7-day activity pill bar chart.
