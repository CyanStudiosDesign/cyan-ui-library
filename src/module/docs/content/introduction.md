---
title: Introduction
description: Learn what Cyan UI Library is, how it works, and how to use its components safely in your application.
---

## What is Cyan UI Library?

Cyan UI Library is a source-based component library for React and Next.js applications. It provides reusable interface components, layout blocks, providers, design tokens, documentation, and a command-line tool for copying component source code into your project.

Unlike a traditional component package, Cyan UI does not hide component implementation inside `node_modules`. When you add a component, its source files are copied into your application. The copied component becomes part of your codebase, so your team can inspect it, modify it, test it, and maintain it directly.

This approach gives teams control over both behavior and presentation while still providing a consistent starting point.

## Core goals

Cyan UI is designed around the following goals:

- Provide reusable components with consistent APIs and styling.
- Keep component source code visible and editable.
- Use shared design tokens instead of isolated hardcoded styles.
- Support light and dark themes through semantic CSS variables.
- Make components easy to discover through documentation and previews.
- Reduce setup work with a component installation CLI.
- Allow teams to adopt one component at a time instead of installing an entire interface framework.

## How the library works

The system contains three main layers.

### Component source

The actual reusable components live inside the UI library:

```text
src/components/
├── ui/
├── blocks/
└── providers/
```

UI components are smaller reusable controls such as Accordion, Alert, Button, Select, and Tooltip.

Blocks are larger interface sections such as tables, tabs, footers, and testimonials.

Providers contain shared application state or context required by other components.

### Component registry and CLI

The Cyan CLI reads source files from its component registry and copies them into the consuming project.

For example:

```bash
cyan add accordion
```

The command locates the Accordion source in the registry, copies it into the configured UI directory, checks whether shared utilities are required, and installs missing external dependencies when necessary.

### Documentation system

Each component has a documentation page generated from structured data and registered preview components.

The component page contains:

- A title and description.
- A live component preview.
- The source code represented by that preview.
- An installation command.
- Manual setup notes.
- Import and usage examples.
- Additional variants and examples.
- An API reference for component props.

The public route follows this pattern:

```text
/components/<component-slug>
```

Examples:

```text
/components/accordion
/components/alert
/components/button
```

## Source-based ownership

When Cyan UI copies a component into your application, your team owns that copied source.

This means you may:

- Change styling to match your product.
- Extend component props.
- Add product-specific behavior.
- Write tests around the copied component.
- Review accessibility and performance for your use case.

It also means updates are not automatically applied to files you have already copied. If the registry receives a newer implementation, you should review the differences before replacing a customized local component.

Use the `--force` option only when you intentionally want to overwrite existing component files.

## Design system foundation

Cyan UI components use semantic design tokens defined in `globals.css`.

Instead of writing a fixed color such as:

```css
background: #ffffff;
```

a component uses a semantic token:

```tsx
<div className="bg-canvas text-fg border-border">
  Content
</div>
```

The token describes the purpose of the value rather than a specific visual color.

Common token groups include:

- Canvas, surface, subtle, inverse, and disabled backgrounds.
- Primary, muted, subtle, and inverse foreground text.
- Primary and secondary brand colors.
- Link colors.
- Default, strong, and disabled borders.
- Success, warning, danger, and information states.
- Spacing, typography, radius, shadow, focus, and z-index values.

Because components use semantic tokens, the same component can adapt to different themes without changing its JSX.

## Component categories

The CLI currently organizes installable source into three categories.

### UI components

UI components are individual controls and reusable interface primitives.

Examples:

```text
accordion
alert
button
checkbox
dialog
select
tooltip
```

List them with:

```bash
cyan list ui
```

### Blocks

Blocks are larger reusable interface sections composed from multiple elements.

Current block examples include:

```text
footer
table
tabs
testimonial
```

List them with:

```bash
cyan list blocks
```

### Providers

Providers contain context or shared state used across components.

List them with:

```bash
cyan list providers
```

## Recommended workflow

Use the following workflow when adopting Cyan UI in a project.

### 1. Initialize the project

Run the initialization command from the root of your React or Next.js project:

```bash
npx cyan-ui-library init
```

This creates `cyan.config.json` and prepares the default `@/*` import alias when needed.

### 2. Explore available components

```bash
npx cyan-ui-library list
```

After the binary is available locally or globally, the shorter command can also be used:

```bash
cyan list
```

### 3. Read the component documentation

Before adding a component, review its:

- Dependencies.
- Required providers.
- Import path.
- Props.
- Accessibility behavior.
- Available variants.

### 4. Add only what the project needs

```bash
cyan add button
```

Installing individual components keeps the project smaller and makes changes easier to review.

### 5. Review the copied source

After installation:

- Confirm the files were copied to the expected directory.
- Review automatically installed dependencies.
- Check imports and aliases.
- Run the application build and lint commands.
- Test the component in both light and dark themes.
- Verify keyboard and screen-reader behavior.

## Project conventions

To keep the library consistent, follow these conventions when modifying copied components:

- Prefer semantic design tokens over hardcoded colors.
- Use the shared spacing and typography scale.
- Add `focus-ring-visible` to interactive elements.
- Preserve accessible HTML roles and ARIA relationships.
- Keep public component APIs typed.
- Use the project `cn()` helper for conditional class merging.
- Avoid changing import paths without updating `cyan.config.json`.
- Test responsive behavior before publishing changes.

## Where to go next

Continue with the following guides:

- Installation explains setup, configuration, and adding components.
- Theming explains design tokens, dark mode, and theme-aware component styling.
- CLI explains every available command, option, alias, and installation behavior.
- Components contains live previews, usage examples, and API references for individual components.
