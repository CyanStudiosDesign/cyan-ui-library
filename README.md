# Cyan UI

Cyan UI is a source-first React component library and documentation site built
with Next.js, TypeScript, and Tailwind CSS.


## Development

```bash
npm install
npm run dev
```

Useful checks:

```bash
npx tsc --noEmit
npm run lint
npm run build
```


## Source layout

```text
src/
  app/          Next.js route files and global styles
  site/         Homepage, docs, navigation, and internal site features
  components/   Reusable UI, blocks, text effects, animations, and providers
  motion/       Shared motion hooks, types, and utilities
  registry/     Component metadata, categories, dependencies, and previews
  lib/          Framework-independent helpers
```

## Conventions

- Use kebab-case for component directories.
- Use PascalCase for React component files and exported components.
- Every public component directory contains `index.ts` and `README.md`.
- Use named exports as the canonical public API and import through the
  component directory barrel.
- Export public prop types from the same barrel as their components.
- Keep route implementation details out of `src/app`; route files should
  compose features from `src/site`.
- Add component metadata once in `src/registry/components.ts`. Navigation and
  documentation consumers derive their lists from that registry.
- Keep shared animation primitives in `src/motion`; page-specific visual
  effects belong to the relevant `src/site` feature.

## Adding a component

See the [contributor guide](docs/adding-a-component.md) for the component layout, docs registry, Customize panel, and verification steps.

1. Add the implementation under the appropriate `src/components` category.
2. Export its public API from the local `index.ts`.
3. Document usage with `src/components/README.template.md`.
4. Add its documentation record under `src/registry/components`.
5. Add previews under `src/registry/previews` and register them in
   `src/registry/previews.ts`.
6. Add category and dependency metadata when applicable.
7. Add a Customize panel using `ComponentPlayground` and register it in
   `src/site/docs/components/playgrounds.ts`. The component's `controls`
   array lists the props visitors can edit and share in the URL.

For an AI implementation brief, use the [Cyan UI component metaprompt](docs/cyan-ui-component-metaprompt.md).

For components inspired by React Bits, start with the
[reusable component prompt](docs/react-bits-component-prompt.md).
