# Fluid Glass

A unified optical material system rendered via shared WebGL2 shaders, cached displacement LUTs, and separable pre-blur, offering four distinct presets (`prism-warp`, `deep-dome`, `clear-crystal`, `frost-veil`) with configurable corner roundness and full parameter overrides.

## Installation

Install `@/lib/liquid-glass` utilities and copy `src/components/fluid/fluid-glass` using Cyan's Tailwind CSS setup.

## Import

```tsx
import { FluidGlass } from "@/components/fluid/fluid-glass";
```

## Usage

Place `<FluidGlass>` inside any positioned container (typically a hero section with photography and live typography) and pass its container selector to `backdrop`:

```tsx
<section className="glass-stage relative grid h-[480px] place-items-center overflow-hidden">
  <img src="/images/liquid-glass/prism-scene.jpg" alt="" className="absolute inset-0 size-full object-cover" />
  <h1 className="relative z-0 text-6xl font-bold text-white">optic warp</h1>
  <FluidGlass variant="prism-warp" roundness={0.25} backdrop=".glass-stage" />
</section>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"prism-warp" \| "deep-dome" \| "clear-crystal" \| "frost-veil"` | `"prism-warp"` | Selects the optical preset parameter profile. |
| `roundness` | `number` | `0.25` | Corner roundness as a fraction of lens side (`0..0.5`). |
| `bevel` | `number` | Preset | Bevel width as a fraction of lens side (`0.01..0.5`). |
| `displacement` | `number` | Preset | Rim displacement strength as a fraction of lens side (`0..0.45`). |
| `blur` | `number` | Preset | Pre-displacement Gaussian blur sigma as a fraction of lens side (`0..0.25`). |
| `dispersion` | `number` | Preset | Symmetric R/B chromatic dispersion scale around displacement. |
| `tint` | `number` | Preset | Veil tint opacity applied after displacement (`0..1`). |
| `tintColor` | `string` | `"#ffffff"` | CSS color used for the veil tint. |
| `rim` | `number` | Preset | Directional ~1px specular rim highlight intensity (`0..1.5`). |
| `shadow` | `number` | Preset | Drop and contact shadow strength (`0..1`). |
| `cornerRadius` | `number` | `0.25` | Alias for `roundness` as a fraction of lens side (`0..0.5`). |
| `squircle` | `boolean` | `true` | Uses Apple continuous-curvature squircle geometry instead of circular arcs. |
| `size` | `number` | Auto | Explicit pixel side length; omit to track `sizeFraction` of parent width. |
| `sizeFraction` | `number` | `0.3` | Lens width as a fraction of parent width when `size` is omitted. |
| `draggable` | `boolean` | `true` | Enables pointer spring dragging and arrow-key repositioning. |
| `handle` | `boolean` | `true` | Renders the translucent circular grab handle below-right of center. |
| `backdrop` | `string` | Parent element | CSS selector for the ancestor element sampled and refracted live. |
| `cacheBackdrop` | `boolean` | `true` | Caches bounded container DOM snapshot so drag frames only pan GPU UVs. |

## Accessibility

Supports keyboard repositioning (`Arrow` keys, `Shift+Arrow` for larger steps, `Home` to reset), `prefers-reduced-motion` (disables spring overshoot and tilt), and `prefers-reduced-transparency` (switches to a high-contrast opaque fallback).

## Dependencies

React, Tailwind CSS, WebGL2, and `@/lib/liquid-glass`.

## Examples

Switch between `"prism-warp"`, `"deep-dome"`, `"clear-crystal"`, and `"frost-veil"`, tune corner roundness from sharp square (`0`) to circular (`0.5`), or override individual optical fractions dynamically without unmounting.
