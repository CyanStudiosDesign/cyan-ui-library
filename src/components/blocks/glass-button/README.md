# Glass Button

A frosted button with an animated label and optional pointer pull.

## Installation

Copy `src/components/blocks/glass-button`, `src/lib/glass-light.ts`, and
`src/lib/GlassLight.module.css`. Use Cyan's Tailwind CSS setup and configure
the `@/` alias to resolve to `src/`.

## Import

```tsx
import { GlassButton } from "@/components/blocks/glass-button";
```

## Usage

```tsx
<GlassButton>Save changes</GlassButton>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `material` | `"clear" \| "tinted"` | `"clear"` | Clear glass refracts the backdrop in Chromium and falls back to blur. Tinted glass uses your own background color. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Sets the button height to 32, 40, 48, or 64 pixels. |
| `tempo` | `"default" \| "quick"` | `Page default` | Controls label transition speed. Omit to inherit setGlassTempo. |
| `tint` | `number` | `0.6` | Dark tint opacity in clear mode, from 0 to 1. |
| `icon` | `ReactNode` | `—` | Optional decorative icon. |
| `iconPosition` | `"start" \| "end"` | `"end"` | Icon placement. |
| `asChild` | `boolean` | `false` | Apply the glass style to one existing element, such as a link. |
| `pull` | `boolean` | `true` | Stretch on drag and spring back on release. |
| `disabled` | `boolean` | `false` | Disables activation. |
| `className` | `string` | `—` | Classes applied to the rendered button or child. |

## Accessibility

Give the button a visible label or an accessible name. Pull and label motion respect reduced motion.

## Dependencies

React, CSS modules, Tailwind CSS, and Cyan's glass lighting helper.

## Examples

Place clear glass over a visible backdrop. Give tinted glass a background and contrasting text color.
