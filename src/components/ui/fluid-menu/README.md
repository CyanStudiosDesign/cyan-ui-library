# Fluid Menu

A button that splits into coloured WebGL liquid drops which merge as you move between them, with corner anchoring, directional fan-out, custom icons or text, and per-blob click handlers.

## Installation

```bash
cyan ui fluid-menu
```

## Import

```tsx
import { FluidMenu } from "@/components/ui/fluid-menu";
```

## Usage

```tsx
<FluidMenu
  corner="top-left"
  direction="bottom-right"
  blobCount={4}
  options={[
    { label: "Home", text: "H", color: "#3b82f6", onClick: () => console.log("Home") },
    { label: "Docs", text: "D", color: "#8b5cf6", onClick: () => console.log("Docs") },
  ]}
/>
```

## API

- `options` (`FluidMenuOption[]`): Up to 7 options with `label`, six-digit hex `color`, `icon` or `text`/`emoji`, and optional `onClick`.
- `blobCount` (`number`): Number of option blobs to display (`1`–`7`).
- `centerSize` (`number`): Diameter in px of the center trigger blob. Defaults to `72`.
- `centerColor` (`string`): Hex color of the center trigger blob.
- `triggerIcon` (`ReactNode`): Custom icon rendered inside the center trigger blob.
- `blobSize` (`number`): Diameter in px of surrounding option blobs. Defaults to `60`.
- `radius` (`number`): Orbit radius in px from the center trigger blob to the first ring. Defaults to `128`.
- `angle` (`number`): Arc angle in degrees for directional fan-out (`bottom`, `right`, `left`, etc.).
- `multiRings` (`boolean`): Wraps overflowing blobs into larger electron-style outer rings staggered in the inner ring's gaps. Defaults to `true`.
- `corner` (`"center" | "top-left" | "top-right" | "bottom-left" | "bottom-right"`): Anchor position for the trigger blob.
- `direction` (`"circle" | "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top" | "bottom" | "left" | "right"`): Direction the blobs fan out toward.
- `onSelect` (`(option: FluidMenuOption) => void`): Called when a drop is chosen.
- `triggerLabel` (`string`): Text on the closed button. Defaults to `"Menu"`.
- `className` (`string`): Classes for the container.

## Accessibility

Drops are real buttons reached with Tab. Escape closes. Reduced motion moves drops at once. Without WebGL the buttons get solid colors.

## Dependencies

- `@/lib/cn`

## Examples

```tsx
<FluidMenu corner="bottom-right" blobCount={4} className="h-80" />
```
