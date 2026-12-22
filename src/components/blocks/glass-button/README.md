# Glass Button

A glass button with a refractive rim, spring motion, and a reflection that follows the pointer.

## Installation

Copy `src/components/blocks/glass-button`, `src/lib/glass-optics.tsx`,
`src/lib/glass-tempo.ts`, `src/lib/GlassEffects.module.css`, and the
[wavy motion files](../../../motion/README.md#wavy-motion). Use Cyan’s Tailwind
CSS setup and configure the `@/` alias to resolve to `src/`.

## Import

```tsx
import { GlassButton } from "@/components/blocks/glass-button";
```

## Usage

```tsx
<GlassButton>Save changes</GlassButton>
```

## Image refraction

Set `src` to the same image you display on the parent. Match its centered
background sizing to `fit`. Pass `backdropRef` when the image is on an
outer element instead. The image must be same-origin or allow CORS.

```tsx
<div className="grid min-h-52 place-items-center bg-cover bg-center"
  style={{ backgroundImage: "url(/studio.jpg)" }}>
  <GlassButton src="/studio.jpg" refraction={1.2} dispersion={0.25} smoothness={0.45}>
    Save changes
  </GlassButton>
</div>
```

Without a sampleable image, the browser uses the live backdrop filter. The
WebGL path samples the image itself, so foreground DOM stays outside the lens.

## Merging nearby buttons

Wrap nearby glass controls in `WavyMergeGroup`. The group blends the
buttons’ metaball fields within `mergeDistance` pixels (12 by default,
0 to turn it off). Each button retains its own click and keyboard behavior.

```tsx
import { GlassButton } from "@/components/blocks/glass-button";
import { WavyMergeGroup } from "@/motion/wavy";

<WavyMergeGroup className="flex gap-[18px]">
  <GlassButton>Save changes</GlassButton>
  <GlassButton>Preview</GlassButton>
</WavyMergeGroup>
```

Pull either button toward the other to bring the surfaces together. The
group also accepts Action Buttons alongside Glass Buttons.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `material` | `"clear" \| "tinted"` | `"clear"` | Clear glass bends a supplied image or the live backdrop where supported and falls back to frost. Tinted glass uses your own background color. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Sets the button height to 32, 40, 48, or 64 pixels. |
| `tempo` | `"default" \| "quick"` | `Page default` | Controls label transition speed. Omit to inherit setGlassTempo. |
| `tint` | `number` | `0.6` | Tint opacity in clear mode, from 0 to 1. |
| `icon` | `ReactNode` | `—` | Optional decorative icon. |
| `iconPosition` | `"start" \| "end"` | `"end"` | Icon placement. |
| `asChild` | `boolean` | `false` | Apply the glass style to one existing element, such as a link. |
| `pull` | `boolean` | `true` | Stretch on drag and spring back on release. |
| `interaction` | `"follow" \| "drag" \| "static"` | Derived from `pull` | Follow moves the light. Drag also pulls the glass. Static holds the light still. |
| `src` | `string` | — | Image to sample in clear mode. |
| `fit` | `"cover" \| "contain"` | `"cover"` | Centered sizing of the sampled image. |
| `backdropRef` | `RefObject<HTMLElement \| null>` | Button parent | Positions and sizes the sampled image. |
| `refraction` | `number` | `1` | Strength of the bezel displacement, from 0 to 2. |
| `dispersion` | `number` | `0.35` | Color separation at the sampled image’s refracted edge, from 0 to 1. |
| `reflection` | `number` | `1` | Rim and pointer light strength, from 0 to 1. |
| `frost` | `number` | `0` | Blur strength, from 0 to 1. |
| `color` | `string` | Black (clear), `#0041c2` (tinted) | Sets the clear tint or tinted surface. Accepts CSS colors and tokens. |
| `highlightColor` | `string` | `"#00bbff"` | Color shown while holding the button down by pointer or keyboard. |
| `shadow` | `number` | `0.5` | Contact shadow strength, from 0 to 1. |
| `elevation` | `number` | `0.4` | Glass depth and shadow offset, from 0 to 1. |
| `smoothness` | `number` | `0.5` | Higher values give the spring a slower response, from 0 to 1. |
| `wobble` | `number` | `0.5` | Amount of spring oscillation and pull stretch, from 0 to 1. |
| `maxDevicePixelRatio` | `number` | `2` | Resolution cap for image refraction, from 1 to 3. |
| `disabled` | `boolean` | `false` | Disables activation. |
| `className` | `string` | `—` | Classes applied to the rendered button or child. |

## Accessibility

Give the button a visible label or an accessible name. Hover, pull, and label motion respect reduced motion. Reduced transparency switches the surface to the theme’s solid color.

## Dependencies

React, CSS modules, and Tailwind CSS. Image refraction uses WebGL 2 when available.

## Examples

Place clear glass over a visible backdrop. Give tinted glass a background and contrasting text color.
