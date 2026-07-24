# Chart

A clean, lightweight data charting engine that builds native vector charts using simple tags. It automatically scales your numbers and updates interactive hover popups without needing heavy third-party packages.

## Installation

```bash
cyan add chart
```

Manual setup:

- Copy the chart component file into your local components/ui directory.
- Verify that your tailwind configuration maps your preferred background data colors (like fill-primary or fill-info).

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { ChartContainer } from "@/components/ui/chart";
```

## Usage

```tsx
export default function ChartDemo() {
  return (
    <ChartContainer data={[
      { label: "Jan", sales: 4500 },
      { label: "Feb", sales: 5900 },
      { label: "Mar", sales: 7100 },
      { label: "Apr", sales: 6200 },
      { label: "May", sales: 8400 }
    ]}>
      <BarChart>
        <Bar dataKey="sales" color="fill-primary" />
        <ChartTooltip position="top" />
      </BarChart>
    </ChartContainer>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `DataPoint[]` | — | An array of objects containing your chart values. Every row inside this list must include a textual 'label' field. |
| `height` | `number` | `300` | Sets the pixel height bounds of the rendering box framework. |
| `Bar.dataKey` | `string` | — | The strict object property name inside your data array row to read from and draw as vector blocks. |
| `Bar.color` | `string` | `"fill-primary"` | Tailwind CSS class string used to fill the bar container vectors with specific design theme colors. |
| `ChartTooltip.position` | `"top" \| "bottom" \| "left" \| "right"` | `"top"` | Sets where the interactive information box pops up relative to the group item you are hovering over. |
| `ChartTooltip.enabled` | `boolean` | `true` | Turns the floating info tooltip on or off during cursor mouseover events. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Chart.tsx`, `index.ts`

## Examples

- **Single Stream Progress:** Tracks one metric across a timeline with automated proportional bar rendering.
- **Clustered Comparison (Multi-Bar):** Renders side-by-side comparative datasets across shared visual grid lines without overlapping.
- **Right Anchored Tooltip:** Demonstrates how to slide out descriptive information bubbles along custom screen boundaries.

Interactive examples: [Chart documentation](/docs/component/chart).
