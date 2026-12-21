# Action Button

A springy glass button for an async action. The arrow merges into the button
on activation, followed by a spinner and a success check.

## Installation

Copy `src/components/ui/action-button`, `src/lib/glass-light.ts`, and
`src/lib/GlassLight.module.css`. Use Cyan's Tailwind CSS setup and configure
the `@/` alias to resolve to `src/`.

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

The full-page sweep is paused. An existing `sweep.change` callback still
runs after a successful action.

## Accessibility

The button supports native keyboard activation and announces pending,
success, and error text in a status region. Reduced motion skips the button transitions.

## Dependencies

React, CSS modules, Tailwind CSS, and Cyan's glass lighting helper.

## Examples

The live docs show a simulated deployment with a replay button and controls
for size, material, and failure.
