# Cyan CLI & Cyan UI Library

Source-first React UI library, self-hosted backend platform (**Harbour**), and **TypeScript SDK** documentation site built with Next.js 16 (App Router + Turbopack), React 19, TypeScript, and Tailwind CSS v4.

- **Cyan UI Library**: [cyancli.com/ui](https://cyancli.com/ui)
- **Cyan Studios**: [studio.cyancli.com](https://studio.cyancli.com)
- **Cyan CLI**: [cyancli.com](https://cyancli.com)

## Ecosystem

- **Home (`/`)**: Overview of the Cyan ecosystem (`Cyan UI`, `Cyan CLI`, `Harbour`, and `@cyanstudios/sdk`).
- **Cyan UI (`/ui`)**: Source-owned React components, blocks, charts, text animations, and WebGL backgrounds copied straight into your codebase via `cyan ui <component>`.
  - `/ui/components` — Interactive component catalog & live studio
  - `/ui/kit` — Application UI kits
  - `/ui/wishlist` — Saved components & kits
  - `/ui/docs` — UI Library installation & usage guide
- **Harbour (`/harbour`)**: Open-source, self-hosted backend with embedded or external PostgreSQL, dashboard, auth, file storage, realtime, and GraphQL/REST APIs (`/harbour/docs`, `/harbour/faq`).
- **TypeScript SDK (`/sdk`)**: Typed client (`@cyanstudios/sdk`) for Harbour auth, storage, CRUD, and realtime subscriptions (`/sdk/docs`, `/sdk/faq`).
- **Docs (`/docs`)**: Unified documentation hub.

## Quickstart (CLI)

```bash
npm install -g cyanstudios@latest

# Initialize UI configuration & add components
cyan init
cyan ui glass-button

# Scaffold and start a local Harbour backend
cyan create backend shop
cyan backend start shop
```

## Development

```bash
npm install
npm run dev
```

Useful checks:

```bash
npx tsc --noEmit
npm run typecheck:components
npm run lint
npm run build
```

Registry scripts:

```bash
npm run gen:registry
npm run validate:registry
```

## Source layout

```text
src/
  app/          Next.js App Router pages, layouts, metadata (sitemap.ts, robots.ts, icon.svg)
  site/         Homepage sections, navbar, footer, docs, FAQ, and Harbour/UI site modules
  components/   Reusable UI, blocks, charts, text effects, backgrounds, animations, and providers
  motion/       Shared spring/wavy motion hooks, types, and utilities
  registry/     Component metadata, categories, dependencies, and previews
  lib/          Framework-independent helpers (cn, sound-engine, animate)
```

## Conventions

- Use `kebab-case` for component directories.
- Use `PascalCase` for React component files and exported components.
- Every public component directory contains `index.ts` and `README.md`.
- Use named exports as the canonical public API and import through the component directory barrel.
- Export public prop types from the same barrel as their components.
- Keep route implementation details out of `src/app`; compose page sections from `src/site`.
- Add component metadata once in `src/registry/components.ts`; navigation, search, and documentation derive their lists from the registry.
- Keep shared animation primitives in `src/motion`; page-specific visual effects belong to `src/site`.

## Adding a component

See the [contributor guide](docs/adding-a-component.md) for the component layout, docs registry, Customize panel, and verification steps.

1. Add the implementation under the appropriate `src/components` category.
2. Export its public API from the local `index.ts`.
3. Document usage with `src/components/README.template.md`.
4. Add its documentation record under `src/registry/components`.
5. Add previews under `src/registry/previews` and register them in `src/registry/previews.ts`.
6. Add category and dependency metadata when applicable.
7. Add a Customize panel using `ComponentPlayground` and register it in `src/site/docs/components/playgrounds.ts`.
