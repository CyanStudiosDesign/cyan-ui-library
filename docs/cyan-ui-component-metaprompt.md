# Cyan UI component metaprompt

Copy the instructions below into another AI developer’s session and fill in the
bracketed brief.

---

Build **[component name]** in the `cyan-ui-library` repository. The brief is
**[appearance, interaction, states, props, defaults, and behavior to verify]**.
Use **[optional reference or assets]** to understand the behavior. Write an
original implementation that fits Cyan UI.

## Read the repo first

Open `AGENTS.md`, `docs/adding-a-component.md`, `src/app/globals.css`, and a
nearby component with the same interaction pattern. For changes that touch
Next.js, consult the installed guides in `node_modules/next/dist/docs/`.
Keep reusable components usable outside Next.js. Use React, TypeScript, CSS,
and existing dependencies. Add `"use client"` for state, handlers, or browser
APIs. Follow the repo’s existing import aliases and component barrels.

## Reuse existing building blocks

Use only the imports the component or demo needs.

```tsx
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input-group";
import { Select, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Tooltip } from "@/components/ui/tooltip";
import { SplitText } from "@/components/text/split-text";
import { useInView, useMotionTrigger } from "@/motion";
import {
  useWavyMotion,
  useReducedMotion,
  stepWavySpring,
  WavyMergeGroup,
} from "@/motion/wavy";
```

- Use `cn` to combine Tailwind classes with caller overrides. Use Cyan’s
  existing controls and overlays when they fit the interaction.
- Use `SplitText` for character or word reveals. Use `useInView` or
  `useMotionTrigger` when a component needs viewport or manual triggers.
- Use `<Button wavy>` for the existing squishy button. For a custom surface,
  create a DOM ref and call `useWavyMotion(ref, { enabled: !reduced, pull: true })`
  after reading `const reduced = useReducedMotion()`. Apply
  `transform: var(--wavy-transform, none)` to the ref element.
- Connect motion `enter`, `leave`, `down`, `move`, and `release` to the matching
  pointer handlers. Release on pointer up, cancel, and lost capture. Honor
  caller handlers, disabled state, and reduced motion. Use `consumeDrag()`
  to suppress a pointer click after a pull while preserving keyboard activation.
- Use `stepWavySpring` for a custom moving indicator. Advance it with elapsed
  seconds and carry position and velocity over when the target changes.
- Use `WavyMergeGroup` for nearby surfaces. Apply `data-glass-button` to the
  surface owner and `data-glass-merge-surface` to the element that defines its
  bounds. Set `--glass-merge-color` when the surface is a nested layer. Read
  `src/motion/README.md` for complete motion examples.
- Prefer native buttons, links, fields, and semantic landmarks. Give controls
  accessible names and visible focus, and test touch and keyboard behavior.
  Guard asynchronous actions against duplicate activation where applicable.

## Use Cyan theme tokens

Use Tailwind classes in TSX and the matching CSS variables in CSS modules.
Check `src/app/globals.css` for the exact names and light and dark values.

| Purpose | Tokens |
| --- | --- |
| Page, panel, and subtle backgrounds | `bg-canvas`, `bg-surface`, `bg-subtle` |
| Text hierarchy | `text-fg`, `text-fg-muted`, `text-fg-subtle` |
| Primary action | `bg-primary`, `hover:bg-primary-hover`, `text-primary-fg` |
| Borders and focus | `border-border`, `border-border-strong`, `focus-ring-visible`; raw CSS `var(--ring)` |
| Disabled state | `bg-disabled`, `text-fg-subtle`, `border-border-disabled` |
| Semantic states | `success`, `warning`, `danger`, and `info` with their `-subtle` and `-strong` variants |
| Radius | `rounded-radius` or `var(--radius)`; `rounded-full` for true pills and circles |
| Spacing and type | `p-4`, `gap-2`, `gap-4`, `font-sans`, `font-mono`, and the theme text-size scale |
| Overlay and elevation | `bg-overlay`, `shadow-sm`, `shadow-md`, `shadow-lg`, and `var(--z-popover)` or the matching semantic layer |

Use raw values for geometry or explicit user-supplied colors where appropriate.
Use the tokens for the theme defaults. Check contrast in both themes, visible
focus, narrow screens, and reduced motion. Keep preview imagery, demo state,
and docs controls out of the reusable component.

## Ship the component and its docs

1. Create `src/components/<category>/<slug>/<Component>.tsx` and an `index.ts`
   that exports the component and its public types. Add
   `<Component>.module.css` if scoped styles are needed. Write a `README.md`
   using `src/components/README.template.md`.
2. Add `src/registry/components/<slug>.ts` with title, installation, import,
   usage, examples, and a complete prop table. Export the record through
   `src/registry/components.ts`. Give the component a category in
   `src/registry/categories.ts`.
3. List the actual source files, internal components, utilities, and peer
   dependencies in `src/registry/dependencies.ts`. Document manual setup for
   unpublished components. Only advertise a CLI command if it installs this
   version and its dependencies.
4. Create `src/registry/previews/<slug>/<Component>Preview.tsx` and register a
   matching lazy preview key in `src/registry/previews.ts`. Use real demo
   state or interactions and keep the preview aligned with the sample code.
5. Create `src/site/docs/components/<Component>Playground.tsx` for Customize
   and register it in `src/site/docs/components/playgrounds.ts`. Import
   `ComponentPlayground` and `usePlaygroundSettings` from
   `./ComponentPlayground`. Use an explicit `controls` array to choose the
   editable props. Normalize query values and keep defaults, live preview,
   code, URL, and Reset in sync. Use the Cyan Input, Select, Switch, and
   Slider for the matching control types.
6. Open `/docs/component/<slug>`. The shared route and registry supply the
   docs sidebar and explorer, so an individual Next.js page is only needed
   for behavior the shared route cannot express.

## Verify and report

Run `npm run validate:registry`, `npm run typecheck:components`,
`npx tsc --noEmit --incremental false`, and ESLint on the changed source.
Run `npm run build` when the environment supports it. In the docs playground,
check the primary interaction, keyboard, touch or narrow layout, reduced motion,
reload with URL settings, and Reset. Report the component import, docs route,
and any checks you could not complete.
