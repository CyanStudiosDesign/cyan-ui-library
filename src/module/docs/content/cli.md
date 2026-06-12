---
title: CLI
description: Use the Cyan UI command-line interface to initialize projects, discover components, copy source files, and manage dependencies.
---

## Overview

The Cyan UI CLI copies reusable React and Next.js component source into your application.

The published package is:

```text
cyan-ui-library
```

It exposes three executable names:

```text
cyan-ui-library
cyan-ui
cyan
```

These commands invoke the same CLI.

The documentation uses:

```bash
cyan
```

For one-time usage or environments where the executable is not installed, use:

```bash
npx cyan-ui-library
```

## Install the CLI

Install the latest published version globally:

```bash
npm install -g cyan-ui-library@latest
```

After installation, use the shorter executable:

```bash
cyan
```

For a one-time command without global installation:

```bash
npx cyan-ui-library@latest <command>
```

## Help

Check the installation and display the complete command reference:

```bash
cyan --help
```

NPX form:

```bash
npx cyan-ui-library@latest --help
```

The help output includes initialization, listing, individual component installation, category installation, and complete registry installation examples.

## Command overview

Use the CLI in this order when setting up a project:

```text
1. cyan --help
2. cyan init
3. cyan list ui
4. cyan add <component>
```

The primary reference commands are:

```text
cyan --help
cyan --version
cyan init
cyan list
cyan add <name>
```

## Version

Display the installed CLI version:

```bash
cyan --version
```

NPX form:

```bash
npx cyan-ui-library --version
```

## Initialize a project

Create the Cyan UI configuration:

```bash
cyan init
```

The `create` alias performs the same action:

```bash
cyan create
```

The command creates:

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

If a configuration file already exists, the CLI keeps the existing file.

Overwrite it intentionally with:

```bash
cyan init --force
```

## List components

List all categories and available source entries:

```bash
cyan list
```

The shorter alias is:

```bash
cyan ls
```

List only UI components:

```bash
cyan list ui
```

List blocks:

```bash
cyan list blocks
```

List providers:

```bash
cyan list providers
```

If an unknown category is supplied, the CLI reports the error and prints valid categories.

## Add one component

Use:

```bash
cyan add <component>
```

Example:

```bash
cyan add accordion
```

Additional examples:

```bash
cyan add alert
cyan add button
cyan add dialog
cyan add navigation-menu
cyan add select
cyan add tooltip
```

The component name should match the public name shown by:

```bash
cyan list ui
```

## Public names and internal folders

Some registry folders use legacy or implementation-specific names. The CLI exposes stable public names through aliases.

Current aliases include:

```text
button          → buttons
context-menu    → contextmenu
navigation-menu → navigationMenu
sidebar-provider → provider
scroll-area     → scrollArea
theme-toggle    → theme
toggle-chip     → toggle
```

Users should always run the public command:

```bash
cyan add navigation-menu
```

Do not depend on internal registry names in documentation or application scripts.

## Add all UI components

```bash
cyan add ui
```

This copies every directory from the UI component registry into the configured `uiDir`.

## Add all blocks

```bash
cyan add blocks
```

This copies every registered block into the configured `blocksDir`.

## Add providers

```bash
cyan add providers
```

This copies provider source into the configured `providersDir`.

## Add everything

Install UI components, blocks, and providers:

```bash
cyan add components
```

Equivalent command:

```bash
cyan add all
```

Use complete installation only when the application genuinely requires most of the registry. Individual installation usually produces a smaller and easier-to-review change.

## Force overwrite

The CLI protects existing component directories by default.

If the destination already exists, it is skipped.

Overwrite an existing component with:

```bash
cyan add accordion --force
```

Short option:

```bash
cyan add accordion -f
```

Overwriting replaces registry-managed files at the destination. Review and commit local modifications before using this option.

## Skip dependency installation

By default, the CLI scans copied source and installs missing external dependencies.

Copy files without installing packages:

```bash
cyan add accordion --no-install
```

Use this when:

- Dependencies are installed in a separate step.
- The project uses a controlled monorepo dependency policy.
- CI handles package installation.
- You want to review required packages first.

## Internal component dependencies

Some components require other Cyan components.

The CLI resolves registered internal dependencies before copying the requested component.

Current dependency relationships include:

```text
calendar        → dropdown-menu
navigation-menu → button
sidebar         → sidebar-provider
theme-toggle    → providers
tree-view       → accordion
```

For example:

```bash
cyan add tree-view
```

also installs the Accordion source required by Tree View.

## External package detection

The CLI scans JavaScript and TypeScript files for:

- ES module imports.
- Side-effect imports.
- CommonJS `require()` calls.

Relative imports and local aliases are not treated as package dependencies.

The CLI ignores framework packages expected to be supplied by the application:

```text
react
react-dom
next
next/image
next/link
next/navigation
next/font/google
```

If copied source uses `@/lib/utils`, the CLI also prepares:

```text
clsx
tailwind-merge
```

Only packages missing from `dependencies`, `devDependencies`, and `peerDependencies` are installed.

## Package manager detection

The package manager is selected from the project lock file.

```text
pnpm-lock.yaml     → pnpm
yarn.lock          → Yarn
bun.lockb          → Bun
bun.lock           → Bun
no recognized lock → npm
```

The generated dependency command is equivalent to:

```bash
pnpm add <dependencies>
yarn add <dependencies>
bun add <dependencies>
npm install <dependencies>
```

## Shared utility handling

Many components use:

```ts
import { cn } from "@/lib/utils";
```

When such an import is detected, the CLI copies the registry utility to the configured `utilsPath`.

Default destination:

```text
src/lib/utils.ts
```

If the utility already exists, it is preserved unless `--force` is used.

The utility depends on:

```text
clsx
tailwind-merge
```

## Import alias handling

When the default alias is `@`, the CLI updates `tsconfig.json` or `jsconfig.json`.

For a source-based project, it configures:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

If the alias already contains the expected target, no change is made.

Custom aliases are not automatically configured. When using another alias:

1. Update `cyan.config.json`.
2. Configure the alias manually in `tsconfig.json` or `jsconfig.json`.
3. Update copied imports if the registry source still uses `@/`.

## Copy destinations

The CLI selects destinations using `cyan.config.json`.

UI components:

```text
uiDir
```

Blocks:

```text
blocksDir
```

Providers:

```text
providersDir
```

Shared utility:

```text
utilsPath
```

The CLI creates destination directories as needed.

## Command examples

Initialize:

```bash
npx cyan-ui-library init
```

List components:

```bash
cyan list ui
```

Install Button:

```bash
cyan add button
```

Install Calendar and its internal dependency:

```bash
cyan add calendar
```

Install Theme Toggle and providers:

```bash
cyan add theme-toggle
```

Install all UI components without external package installation:

```bash
cyan add ui --no-install
```

Replace an existing component:

```bash
cyan add accordion --force
```

## Command results

After an add operation, the CLI reports:

- Files or directories added.
- Existing destinations skipped.
- Shared utilities copied or skipped.
- Missing external dependencies being installed.
- A final count of added and skipped items.

Example result shape:

```text
Added accordion -> src/components/ui/accordion
Dependencies already installed.

Done. Added 1 item.
```

## Error handling

### Unknown component

If a component or group is unknown:

```text
Component or group "<name>" was not found.
```

The CLI then prints available entries.

Check valid names with:

```bash
cyan list ui
```

### Unknown category

If `list` receives an unsupported category, the CLI prints available categories.

```bash
cyan list unknown
```

### Existing destination

If the destination exists:

```text
Skipped <component>; already exists. Use --force to overwrite.
```

### Missing `package.json`

Source files may still be copied, but external dependency installation is skipped when the project does not contain `package.json`.

### Missing registry utility

If a component requires `cn()` but the registry utility is unavailable, the CLI reports a warning. The consuming project must provide a compatible utility manually.

## CI and team usage

For predictable team workflows:

- Commit `cyan.config.json`.
- Run commands from the repository root.
- Commit copied component source.
- Review CLI-generated changes like normal application code.
- Avoid `--force` in automated workflows unless replacement is intentional.
- Use `--no-install` when dependency updates are managed by another system.
- Run build, lint, and tests after adding components.

Because Cyan UI copies source into the project, installation results should be code-reviewed rather than treated as opaque generated output.

## Updating installed components

The CLI currently copies registry source; it does not perform a semantic merge with local changes.

To update an installed component safely:

1. Commit the existing implementation.
2. Compare it with the latest registry source.
3. Decide whether local changes must be retained.
4. Use `--force` only after reviewing the impact.
5. Restore or reapply intentional customizations.
6. Run tests and inspect both themes.

This process preserves the main advantage of source ownership while avoiding accidental loss of local work.
