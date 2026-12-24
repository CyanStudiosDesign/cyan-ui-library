# AI Agent Guide: Creating a Component in Cyan UI Library

This guide is self-contained. Follow it whenever you are asked to create or update a component in `cyan-ui-library`, even if you have not read the rest of the repository.

---

## 1. Where Components Live

Choose the folder that matches the component's role:

| Folder | Role | Examples |
| :--- | :--- | :--- |
| `src/components/ui/<slug>/` | Core interactive controls & primitives | `button`, `select`, `badge`, `switch`, `tree-view`, `action-button` |
| `src/components/blocks/<slug>/` | Larger compositions & rich blocks | `glass-button`, `footer`, `terminal-play`, `terminal-code` |
| `src/components/text/<slug>/` | Text animations | `split-text`, `count-up`, `circular-text`, `rotating-text` |
| `src/components/animate/<slug>/` | General motion components | `counter` |
| `src/components/providers/<slug>/` | Shared React context providers | `theme`, `sidebar` |

Use **kebab-case** for `<slug>` (e.g. `action-button`) and **PascalCase** for `<Name>` (e.g. `ActionButton`).

---

## 2. Files to Create (All in One Folder)

You only need to work inside `src/components/<folder>/<slug>/`. Create these files:

1. **`<Name>.tsx`** — Component implementation (add `"use client";` at line 1 if it uses hooks, state, refs, or browser APIs).
2. **`<Name>.module.css`** *(optional)* — Scoped CSS module if needed.
3. **`index.ts`** — Canonical barrel exports:
   ```ts
   export { <Name>, type <Name>Props } from "./<Name>";
   export { default } from "./<Name>"; // optional if default export exists
   ```
4. **`<Name>.meta.ts`** — Single source of truth for docs, category, dependencies, Customize playground, examples, and API props.
5. **`<Name>.demo.tsx`** — Client file exporting `Playground` (for Customize) and all named example components referenced by `<Name>.meta.ts`.
6. **`README.md`** — Required by `validate-registry.mjs`. Must contain these exact `##` headings:
   - `## Installation`
   - `## Import`
   - `## Usage`
   - `## API`
   - `## Accessibility`
   - `## Dependencies`
   - `## Examples`

> **Important:** You do **NOT** need to manually edit `src/registry/components.ts`, `src/registry/categories.ts`, `src/registry/dependencies.ts`, `src/registry/previews.ts`, or `src/site/docs/components/playgrounds.ts`. Running `npm run gen:registry` generates those automatically from `*.meta.ts` and `*.demo.tsx`.

---

## 3. Hard Rules for Component Source (`<Name>.tsx`)

- **No framework-specific imports:** Never import from `next/*` (`next/link`, `next/image`, `next/navigation`, etc.) inside `src/components/**`. Use standard HTML elements (`<a>`, `<img>`, `<button>`) or accept a `linkComponent` / `asChild` prop.
- **No direct `@/` imports to `src/site/**` or `src/registry/**`** inside distributable component files.
- **Design tokens:** Use Cyan's Tailwind/CSS variables (`bg-canvas`, `bg-surface`, `bg-subtle`, `text-fg`, `text-fg-muted`, `text-fg-subtle`, `border-border`, `bg-primary`, `text-primary`, `rounded-radius`, `focus-ring-visible`) rather than hardcoded light/dark colors.
- **Accessibility:** Support keyboard navigation, ARIA attributes (`aria-expanded`, `aria-selected`, `role`, etc.), and `prefers-reduced-motion`.

---

## 4. Shared Utilities & Helpers You Can Import

`scripts/generate-registry.mjs` auto-detects imports from `@/lib/*`, `@/motion/*`, and `@/components/*` when generating dependency metadata. Reuse these instead of reimplementing them:

### Class Names
```ts
import { cn } from "@/lib/cn";
// cn("base-class", condition && "active-class", className)
```

### Liquid Glass (WebGL2 Refraction, Reflections & Swell/Pull)
```tsx
import {
  GlassLayer,
  type GlassLayerProps,
  type GlassMaterial,   // "clear" | "tinted"
  type GlassDroplet,    // "none" | "apart" | "merged"
  type GlassOptics,
  GlassSurfaceProvider,
  useGlassSurface,
  type GlassSurface,    // "liquid" | "frosted" | "hybrid"
  type GlassLook,
} from "@/lib/liquid-glass";
```
How to attach `GlassLayer` to any positioned host element (button, pill, card, dropdown):
1. Add `data-glass-host=""`, `style={{ isolation: "isolate" }}`, and `position: relative` (`relative`) to the host element.
2. Render `<GlassLayer ... />` as the **first child** inside the host.
3. Wrap your foreground content (text, icons) in `relative z-10` so it sits above the glass canvas.
```tsx
<button data-glass-host="" style={{ isolation: "isolate" }} className="relative overflow-hidden rounded-full px-4 py-2">
  <GlassLayer material="clear" tint={0.35} pull={false} swell={true} optics={{ cursorLight: true }} />
  <span className="relative z-10">Click me</span>
</button>
```

### Glass Tempo & Optics Constants
```ts
import { useGlassTempo, setGlassTempo, type GlassTempo } from "@/lib/glass-tempo";
// useGlassTempo(tempo?: "default" | "quick") -> returns 400 or 250 (ms)
```

### Wavy Motion & Liquid Merging
```ts
import {
  clamp,
  stepWavySpring,
  useWavyMotion,
  useReducedMotion,
  WavyMergeGroup,
} from "@/motion/wavy";
```
- Wrap sibling `data-glass-merge-surface=""` elements (like adjacent `GlassButton`s or a `Select` trigger + dropdown) in `<WavyMergeGroup mergeDistance={24}>` to create a liquid bridge between them.

### General Motion Triggers (In-View / Manual / Immediate)
```ts
import { useInView, useMotionTrigger } from "@/motion";
```

### Existing UI Primitives You Can Compose
Always import from the component's directory barrel (never deep-import internal files):
- `@/components/ui/button` (`Button`)
- `@/components/ui/badge` (`Badge`)
- `@/components/ui/switch` (`Switch`)
- `@/components/ui/select` (`Select`, `SelectItem`, `SelectGroup`)
- `@/components/ui/accordion` (`Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`)
- `@/components/ui/wavy-navbar` (`WavyNavbar`)
- `@/components/ui/tree-view` (`TreeView`, `TreeFolder`, `TreeItem`)
- `@/components/ui/typography` (`Text`)

---

## 5. `<Name>.meta.ts` Template

```ts
import type { ComponentMeta } from "@/registry/types";

const defaultExampleCode = `<MyComponent variant="primary">Hello</MyComponent>`;

export const myComponentMeta: ComponentMeta = {
  slug: "my-component",
  title: "My Component",
  category: "display", // "blocks" | "inputs" | "navigation" | "feedback" | "layout" | "display" | "text" | "animate"
  isNew: true,         // Optional: adds to "Newly Added" sidebar section with a NEW badge
  description: "Concise one-sentence description of what the component does.",

  // Optional: only needed for external npm packages (internal @/lib, @/motion, @/components are auto-detected)
  dependencies: {
    packages: ["lucide-react"],
  },

  usage: {
    importCode: `import { MyComponent } from "@/components/ui/my-component";`,
    exampleCode: defaultExampleCode,
  },

  // Optional: renders an interactive Customize section at the top of the docs page
  playground: {
    controls: [
      {
        type: "select",
        name: "variant",
        label: "Variant",
        defaultValue: "primary",
        options: [
          ["primary", "Primary"],
          ["outline", "Outline"],
        ],
      },
      {
        type: "boolean",
        name: "disabled",
        label: "Disabled",
        defaultValue: false,
      },
      // Other supported control types:
      // { type: "range", name: "gap", label: "Gap", defaultValue: 8, min: 0, max: 32, step: 1 }
      // { type: "color", name: "color", label: "Color", defaultValue: "#3b82f6" }
      // { type: "text", name: "label", label: "Label", defaultValue: "Hello" }
      // Optional visibility predicate on any control: when: (values) => values.variant === "primary"
    ],
    code: (values, importCode) =>
      `${importCode}\n\n<MyComponent variant="${values.variant}"${
        values.disabled === "true" ? " disabled" : ""
      }>Hello</MyComponent>`,
  },

  // Note:
  // - If `playground` is omitted, examples[0] renders as the top #preview.
  // - examples.slice(1) render in the bottom #examples section (below API Reference).
  examples: [
    {
      id: "default",
      title: "Default",
      demo: "DefaultPreview",
      code: defaultExampleCode,
    },
    {
      id: "variants",
      title: "Variants",
      description: "Available visual styles.",
      demo: "VariantsPreview",
      code: `<div className="flex gap-3">\n  <MyComponent variant="primary">Primary</MyComponent>\n  <MyComponent variant="outline">Outline</MyComponent>\n</div>`,
    },
  ],

  props: [
    {
      name: "variant",
      type: '"primary" | "outline"',
      defaultValue: '"primary"',
      description: "Visual style of the component.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Disables interaction.",
    },
  ],
};
```

---

## 6. `<Name>.demo.tsx` Template

```tsx
"use client";

import type { ComponentProps } from "react";
import { MyComponent } from "./MyComponent";

type Variant = NonNullable<ComponentProps<typeof MyComponent>["variant"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <MyComponent
      variant={(values.variant as Variant) || "primary"}
      disabled={values.disabled === "true"}
    >
      Hello
    </MyComponent>
  );
}

export function DefaultPreview() {
  return <MyComponent variant="primary">Hello</MyComponent>;
}

export function VariantsPreview() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <MyComponent variant="primary">Primary</MyComponent>
      <MyComponent variant="outline">Outline</MyComponent>
    </div>
  );
}
```

---

## 7. Generate & Verify

After creating the files, run:

```zsh
npm run gen:registry
npm run validate:registry
npm run typecheck:components
npx tsc --noEmit
npm run lint
```

Then visit `http://localhost:3000/docs/component/<slug>` to verify the live Customize playground, CLI/Manual installation tree, API Reference, and bottom Examples.
