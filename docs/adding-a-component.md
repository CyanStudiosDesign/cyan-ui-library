# Add a component to Cyan UI

Start the docs site with `npm install` and `npm run dev`. Use the URL printed
by Next.js. Read the repository's `AGENTS.md` before changing any route or
Next-specific code.

## 1. Build the component

Choose the appropriate category under `src/components`. For a UI component
named Example, use this layout.

```text
src/components/ui/example/
  Example.tsx
  Example.module.css  # if needed
  index.ts
  README.md
```

Use a named export and export the public prop type from `index.ts`. Keep the
component usable in a React project outside Next.js. Add `"use client"` when a
file uses browser APIs, event handlers, or hooks that require the client.

Reuse Cyan's components and shared helpers before adding another dependency.
Use the theme tokens in `src/app/globals.css` for colors and use CSS modules
for styles that need local scoping. Check light and dark themes. For
interactive controls, use appropriate HTML elements, name the control, show
keyboard focus, and respect reduced motion. If you use a reference component,
implement the behavior in your own code and use assets you have permission to
ship.

## 2. Register it in the docs

1. Fill out the component README using `src/components/README.template.md`.
2. Create `src/registry/components/example.ts` and add its docs record to
   `src/registry/components.ts`. Include an import example, props, defaults,
   and installation steps.
3. Add the slug to `src/registry/categories.ts`. List the shipped files,
   internal components, utilities, and packages in
   `src/registry/dependencies.ts`.
4. Put the live example under `src/registry/previews/example` and register a
   lazy preview key in `src/registry/previews.ts`. Use that key in the docs
   record. Match the example code to the preview.
5. Open `/docs/component/example` and confirm the component appears in the
   sidebar and explorer. The shared route uses the registry to build the page.

Adding an entry to this site's registry adds it to the docs. To offer CLI
installation, also add and verify it in the Cyan CLI package's registry.
Until that is available, list the files, tokens, and dependencies to copy in the
manual setup instructions.

## 3. Add a Customize panel

Create a playground under `src/site/docs/components` and register it by slug
in `playgrounds.ts`. Use `ComponentPlayground` for the Preview, Code, and
Customize panels and `usePlaygroundSettings` for URL settings and Reset.

List editable props in an explicit `controls` array. Pick a few props that help
people understand the component and leave the complete API in the prop table.
Give each control a default and normalize its query values. Use Cyan's Input,
Select, Slider, and Switch where they fit. Keep the preview and generated code
in sync. See `OnThisPagePlayground.tsx` for a numeric and boolean example.

## 4. Verify the result

Run these checks from the repository root.

```bash
npm run validate:registry
npm run typecheck:components
npx tsc --noEmit
```

Lint the changed files and open the docs page. Try the main interaction with
a pointer and keyboard, check a narrow layout, and reload the page after
changing a setting to verify URL persistence. Check that Reset restores the
component defaults.

For a React Bits reference, use the
[component prompt](react-bits-component-prompt.md) to describe the behavior and
the Cyan implementation you want.
