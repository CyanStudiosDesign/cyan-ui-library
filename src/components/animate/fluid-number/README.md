# Fluid Number

Locale-aware animated numeric display built around `Intl.NumberFormat.formatToParts` with independently rolling digit reels for decimals, currencies, percentages, and compact values.

## Installation

Copy `src/components/animate/fluid-number` or install via Cyan CLI:

```bash
npx cyanstudios@latest ui fluid-number
```

## Import

```tsx
import { FluidNumber } from "@/components/animate/fluid-number";
```

## Usage

```tsx
import { FluidNumber } from "@/components/animate/fluid-number";

export function Example() {
  return (
    <FluidNumber
      value={1299.99}
      format={{ style: "currency", currency: "USD" }}
      className="text-5xl font-semibold text-fg"
    />
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Numeric value to format and animate. |
| `locales` | `Intl.LocalesArgument` | `undefined` | Locale string or list passed to `Intl.NumberFormat`. |
| `format` | `Intl.NumberFormatOptions` | `undefined` | Intl formatting configuration (currency, percent, compact, precision). |
| `prefix` | `string` | `""` | Static prefix string rendered before the formatted value. |
| `suffix` | `string` | `""` | Static suffix string rendered after the formatted value. |
| `animated` | `boolean` | `true` | Animates digit reels when `value` changes. |
| `respectMotionPreference` | `boolean` | `true` | Disables reel transitions under `prefers-reduced-motion`. |
| `trend` | `number \| ((prev, next) => number)` | Auto | Overrides `data-direction` (`up`, `down`, `neutral`). |
| `transformTiming` | `number \| string` | `"560ms cubic-bezier(.2,.75,.2,1)"` | Transition timing for digit reels. |

## Accessibility

Uses `aria-label` with the formatted localized number while marking individual visual digit reels `aria-hidden="true"`, and disables transitions under `@media (prefers-reduced-motion: reduce)`.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`

## Examples

- Shuffle between decimals, currency, compact numbers, percentages, and negative values, or toggle live dashboard snapshots.
