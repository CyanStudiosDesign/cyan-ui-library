# Action Button

A springy glass button for an async action. The arrow merges into the button
on activation, followed by a spinner and a success check.

## Installation

Copy `src/components/ui/action-button` and `src/lib/glass-optics.tsx`,
`src/lib/glass-tempo.ts`, `src/lib/GlassEffects.module.css`, and the
[wavy motion files](../../../motion/README.md#wavy-motion).
Use Cyan’s Tailwind CSS setup and configure the `@/` alias to resolve to `src/`.

## Import

```tsx
import { ActionButton, type ActionButtonProps } from "@/components/ui/action-button";
```

## Usage

```tsx
<ActionButton
  onAction={publish}
  pendingLabel="Publishing"
  successLabel="Published"
  errorLabel="Try again"
>
  Publish
</ActionButton>
```

## API

Return a promise from `onAction` to keep the button pending while work runs.
Set `onActionError` to capture failures. Change `resetKey` to reset an
instance, or set `resetAfter` to return to idle automatically after success.

Use `tempo="quick"` for a 250 ms label transition, or omit it to follow
`setGlassTempo` from Glass Button. `size` supports `sm`, `md`, `lg`, and
`xl`. Use `icon`, `iconPosition`, and `gap` to arrange the idle droplet.
Hovering or pressing either part animates both. Each part can still be
pulled independently, and the surfaces join as they get close. Clicking
either activates the same action and completes the merge. Keyboard users reach a single control.
Wrap adjacent glass controls in `WavyMergeGroup` from `@/motion/wavy` to let
their surfaces join during a pull.

Clear glass exposes `tint`, `refraction`, and `frost`. It bends the live
backdrop where supported and uses blur elsewhere. Tinted glass reads your
background class or style unless you provide `color`. The default tinted
color is `#0041c2`. `highlightColor` sets the tint while held and defaults to
`#00bbff`. `reflection` adjusts the moving rim light.
`pull`, `smoothness`, and `wobble` control drag and release motion.

You can return a promise from `onClick` in place of `onAction`. If both
are provided, the button waits for both. With `asChild`, provide one
interactive element. Its contents supply the idle label.

The full-page sweep is paused. An existing `sweep.change` callback still
runs after a successful action.

## Accessibility

The button supports native keyboard activation and announces pending,
success, and error text in a status region. `pendingAnnouncement` overrides
the pending message. Use `focusableWhenDisabled` to keep a disabled action in
the tab order. Reduced motion skips the visual transitions.

## Dependencies

React, CSS modules, Tailwind CSS, and Cyan’s shared glass motion, tempo, and optics utilities.

## Examples

The live docs show a simulated deployment with a replay button and controls
for size, material, tempo, icon placement, pull, and optics.
