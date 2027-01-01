# Fluid Card

A composable card powered by the reusable Fluid Glass optical system (`FluidSurface` / `useFluidGlass`), letting any component switch seamlessly between `prism-warp`, `deep-dome`, `clear-crystal`, `frost-veil`, and `none`.

## Installation

Copy `src/components/fluid/fluid-card` along with `@/lib/liquid-glass` utilities, or install with Cyan CLI:

```bash
npx cyanstudios@latest ui fluid-card
```

## Import

```tsx
import {
  FluidCard,
  FluidCardHeader,
  FluidCardTitle,
  FluidCardDescription,
  FluidCardContent,
  FluidCardFooter,
} from "@/components/fluid/fluid-card";
```

To add the same Fluid Glass effect to any custom component, import `FluidSurface` or `useFluidGlass` + `FluidGlassEffect` directly from `@/lib/liquid-glass`:

```tsx
import { FluidSurface } from "@/lib/liquid-glass";

export function CustomGlassBox({ glass }: { glass: "prism-warp" | "deep-dome" | "clear-crystal" | "frost-veil" | "none" }) {
  return (
    <FluidSurface variant={glass} className="rounded-2xl p-5">
      Any custom content
    </FluidSurface>
  );
}
```

## Usage

```tsx
<section className="stage relative grid min-h-[420px] place-items-center overflow-hidden">
  <img src="/images/liquid-glass/prism-scene.jpg" alt="" className="absolute inset-0 size-full object-cover" />
  <FluidCard variant="prism-warp" backdrop=".stage" className="max-w-sm text-white">
    <FluidCardHeader>
      <FluidCardTitle>Spectral Card</FluidCardTitle>
      <FluidCardDescription>Reacts live to underlying imagery and typography.</FluidCardDescription>
    </FluidCardHeader>
  </FluidCard>
</section>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"prism-warp" \| "deep-dome" \| "clear-crystal" \| "frost-veil" \| "none"` | `"frost-veil"` | Selects the Fluid Glass optical material preset, or `"none"` to disable glass optics. |
| `roundness` | `number` | CSS radius | Optional corner roundness (`0..0.5`). Omit to automatically match the card's CSS `border-radius`. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and typography scale inside the card. |
| `bevel` | `number` | Preset | Edge bevel width as a fraction of the shorter side (`0.01..0.5`). |
| `displacement` | `number` | Preset | Rim displacement pull strength (`0..0.45`). |
| `blur` | `number` | Preset | Pre-displacement blur sigma (`0..0.25`). |
| `dispersion` | `number` | Preset | R/B chromatic dispersion scale inside displaced bevels. |
| `tint` | `number` | Preset | Veil tint opacity applied after displacement (`0..1`). |
| `rim` | `number` | Preset | Directional ~1px bright specular rim highlight (`0..1.5`). |
| `shadow` | `number` | Preset | Outer contact and drop shadow intensity (`0..1`). |
| `squircle` | `boolean` | `true` | Uses Apple continuous-curvature squircle geometry instead of circular arcs. |
| `backdrop` | `string` | Parent element | CSS selector for the ancestor element sampled behind the card. |

## Accessibility

Respects `prefers-reduced-transparency: reduce` with an opaque high-contrast fallback surface and falls back cleanly when `variant="none"` is selected.

## Dependencies

React, Tailwind CSS, WebGL2, and `@/lib/liquid-glass`.

## Examples

Switch dynamically between `"prism-warp"`, `"deep-dome"`, `"clear-crystal"`, `"frost-veil"`, and `"none"` using one prop, or wrap custom elements using `FluidSurface` or `useFluidGlass`.
