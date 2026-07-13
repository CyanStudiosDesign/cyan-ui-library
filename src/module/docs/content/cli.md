---
title: CLI
description: Use the Cyan UI CLI to initialize a project, discover components, and copy source files into your app.
---

## What The CLI Does

The Cyan UI CLI copies component source into your project. It is not a runtime
dependency and it does not hide components inside `node_modules`.

You use it to:

- Create `cyan.config.json`.
- List available UI components, blocks, and providers.
- Copy selected source files into your app.
- Copy shared utilities such as `cn()` when required.
- Install missing external packages when a component needs them.

After a component is copied, it is normal application code owned by your
project.

## Command Styles

You can run every command with `npx`:

```bash
npx cyan-ui-library@latest add button
```

Or install the CLI once and use the shorter command:

```bash
npm install -g cyan-ui-library@latest
cyan add button
```

Both styles use the same CLI. Use `npx` for one-off usage and `cyan` if you work
with the library often.

## Common Workflow

Most projects only need this flow:

```bash
cyan init
cyan list ui
cyan add button
```

Initialize once, list what is available, then add only the components you need.

## Initialize

Run from the root of your React or Next.js project:

```bash
cyan init
```

This creates:

```text
cyan.config.json
```

Default configuration:

```json
{
  "componentsDir": "src/components",
  "uiDir": "src/components/ui",
  "blocksDir": "src/components/blocks",
  "providersDir": "src/components/providers",
  "utilsPath": "src/lib/utils.ts",
  "cssPath": "src/app/globals.css",
  "alias": "@"
}
```

If the config already exists, the CLI keeps it. Use `--force` only when you
intentionally want to recreate it:

```bash
cyan init --force
```

## List Available Source

List everything:

```bash
cyan list
```

List one category:

```bash
cyan list ui
cyan list blocks
cyan list providers
```

The short alias also works:

```bash
cyan ls ui
```

Use the public names shown by the list command when installing components.

## Add Components

Add one component:

```bash
cyan add accordion
```

Add a larger group:

```bash
cyan add ui
cyan add blocks
cyan add providers
```

Add the full registry only when you truly need most of it:

```bash
cyan add all
```

Individual installs are easier to review and keep your project smaller.

## Existing Files

The CLI does not overwrite existing destinations by default. If a component is
already present, it is skipped.

To replace it intentionally:

```bash
cyan add accordion --force
```

Use this carefully. Copied components may have local product changes, and
`--force` can replace them.

## Dependencies

After copying files, the CLI scans imports and installs missing external
packages using the package manager detected from your lock file.

```text
pnpm-lock.yaml     -> pnpm
yarn.lock          -> Yarn
bun.lock or bun.lockb -> Bun
no recognized lock -> npm
```

If your team manages dependencies separately, copy files without installing
packages:

```bash
cyan add button --no-install
```

Components that use the shared `cn()` helper also need:

```text
clsx
tailwind-merge
```

The CLI copies the utility to `utilsPath` when needed.

## Internal Dependencies

Some Cyan UI components depend on other Cyan UI source files. The CLI installs
known internal dependencies automatically.

Examples:

```text
calendar        -> dropdown-menu
navigation-menu -> button
sidebar         -> sidebar-provider
theme-toggle    -> providers
tree-view       -> accordion
```

So if you run:

```bash
cyan add tree-view
```

the Accordion source needed by Tree View is copied too.

## Useful Commands

```bash
cyan --help
cyan --version
cyan init
cyan list ui
cyan add button
cyan add button --no-install
cyan add button --force
```

Equivalent `npx` form:

```bash
npx cyan-ui-library@latest <command>
```

## Team Usage

For predictable project workflows:

- Commit `cyan.config.json`.
- Run commands from the repository root.
- Commit copied component source.
- Review copied files like normal application code.
- Avoid `--force` unless replacement is intentional.
- Use `--no-install` when dependency changes are controlled elsewhere.
- Run your normal build, lint, and tests after adding components.

The CLI gets code into your project. Your team still owns the review,
customization, and maintenance of that code.
