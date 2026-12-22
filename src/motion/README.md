# Motion

Small dependency-free motion primitives for Cyan UI animated components.

## In View

```tsx
import { useInView } from "@/motion";

function Section() {
  const { ref, isInView } = useInView({
    once: true,
    amount: 0.25,
    margin: "0px 0px -10% 0px",
  });

  return <section ref={ref}>{isInView ? "Visible" : "Waiting"}</section>;
}
```

## Component Triggers

Animated components can use the same Framer-like shape:

```tsx
<SplitText
  text="Animate when visible"
  trigger="in-view"
  whileInView={{ opacity: 1, y: 0 }}
  initial={{ opacity: 0, y: 18 }}
  transition={{ duration: 0.6, staggerChildren: 0.035 }}
  viewport={{ once: true, amount: 0.3 }}
/>
```

Available trigger modes:

```tsx
<SplitText text="Immediate" trigger="immediate" />
<SplitText text="In view" trigger="in-view" viewport={{ once: true }} />
<SplitText text="Manual" trigger="manual" startWhen={active} />
```

`whileInView` automatically makes the trigger `in-view` when no explicit
`trigger` is provided.

## Wavy motion

Import the spring, pull, and merge utilities from `@/motion/wavy`. For a
manual install, copy `wavy.ts`, `useWavyMotion.ts`, and
`WavyMergeGroup.tsx` from this directory.

```tsx
"use client";

import { useRef } from "react";
import { useWavyMotion, useReducedMotion } from "@/motion/wavy";

export function HoverButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const motion = useWavyMotion(ref, { enabled: !reduced });

  return (
    <button
      ref={ref}
      type="button"
      style={{ transform: "var(--wavy-transform, none)" }}
      onPointerEnter={motion.enter}
      onPointerLeave={motion.leave}
    >
      Save changes
    </button>
  );
}
```

Enable `pull: true` and connect `down`, `move`, and `release` to pointer
down, move, up, cancel, and lost capture as appropriate. Use `consumeDrag()`
in the click handler when a pull should suppress the click. The hook also
supports optional pointer lighting through `follow`.

`stepWavySpring` advances a spring by a time step in seconds. Use it to
animate your own position or size values, as Wavy Navbar does. Keep the
current value and velocity when changing a target.

`WavyMergeGroup` computes a shared outline for nearby surfaces. Put the
group around the participating controls. Mark each moving surface owner
with `data-glass-button` and the element that defines its pill bounds with
`data-glass-merge-surface`. The same element can carry both attributes.
Set `--glass-merge-color` on a nested surface or use a background color
on a surface that is its own owner. The group keeps each control’s hit
area and focus behavior independent.
