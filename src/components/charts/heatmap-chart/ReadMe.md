# Heatmap Chart

Matrix activity heatmap with configurable intensity color scale, rounded cells, and interactive hover readouts.

## Installation

```bash
cyan ui heatmap-chart
```

## Import

```tsx
import { HeatmapChart } from "@/components/charts/heatmap-chart";
```

## Usage

```tsx
<HeatmapChart data={matrix} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `number[][]` | - | 2D numeric matrix of intensities. |
| `accentColor` | `string` | `"#22c55e"` | Color used for active cells. |
| `cellRadius` | `number` | `4` | Cell border radius in pixels. |
| `showLegend` | `boolean` | `true` | Shows intensity scale legend. |

## Accessibility

Displays live cell coordinate and value readouts on pointer hover.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `HeatmapChart.tsx`, `index.ts`

## Examples

- **Default:** 5×8 weekly activity heatmap.
