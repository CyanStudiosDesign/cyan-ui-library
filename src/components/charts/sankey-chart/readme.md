# Sankey Chart

Interactive SVG Sankey flow diagram with smooth cubic bezier ribbons, path highlighting, and `Counter` readout.

## Installation

```bash
cyan ui sankey-chart
```

## Import

```tsx
import { SankeyChart } from "@/components/charts/sankey-chart";
```

## Usage

```tsx
<SankeyChart nodes={nodes} links={links} />
```

## API

See the component props table in the documentation.

## Accessibility

Labels all flow nodes clearly and respects `prefers-reduced-motion`.

## Dependencies

- `clsx`
- `tailwind-merge`

## Examples

- Default
