---
title: Installation
description: Install, initialize, and configure Cyan UI Library in a React or Next.js project.
---

## Overview

Cyan UI uses a command-line tool that copies component source code into your project. You can run the CLI directly with NPX or install the package so the shorter `cyan` command is available.

The package name is:

```text
cyan-ui-library
```

The package exposes these equivalent executable names:

```text
cyan-ui-library
cyan-ui
cyan
```

The documentation uses the shortest form:

```bash
cyan add button
```

When the binary is not installed or is not available in your current shell, use the NPX form:

```bash
npx cyan-ui-library add button
```

## Quick start

Follow these steps in order from the root of your React or Next.js project.

### 1. Install the Cyan UI CLI

Install the latest published version globally:

```bash
npm install -g cyan-ui-library@latest
```

This makes the shorter `cyan` command available in your terminal.

### 2. Check the available commands

Confirm that the CLI is installed and display its command reference:

```bash
cyan --help
```

If the global command is unavailable, use:

```bash
npx cyan-ui-library@latest --help
```

### 3. Initialize Cyan UI

Run the command from the project root:

```bash
cyan init
```

This creates `cyan.config.json` and prepares the default import alias.

### 4. View available components

```bash
cyan list ui
```

### 5. Add the component you need

For example, install Button:

```bash
cyan add button
```

Replace `button` with any public component name shown by `cyan list ui`.

### 6. Import and use the component

Open the component documentation page and use the import path shown there.

For example:

```tsx
import { Button } from "@/components/ui/buttons/Buttons";
```

The complete setup order is:

```text
Install CLI → View help → Initialize → List components → Add component → Import component
```

## Prerequisites

Before using the CLI, your project should have:

- A `package.json` file.
- A React or Next.js application.
- Node.js and a supported package manager.
- Write access to the project source directories.

The CLI detects the package manager from lock files:

- `pnpm-lock.yaml` selects pnpm.
- `yarn.lock` selects Yarn.
- `bun.lockb` or `bun.lock` selects Bun.
- If no recognized lock file exists, npm is used.

Run all commands from the root of the application where `package.json` and the source directory are located.

## Initialize the project

Initialize Cyan UI with:

```bash
npx cyan-ui-library init
```

The installed binary form is:

```bash
cyan init
```

The `init` command creates:

```text
cyan.config.json
```

It also checks the TypeScript or JavaScript configuration and prepares the `@/*` import alias when the default alias is used.

If `cyan.config.json` already exists, initialization stops without overwriting it.

To replace an existing configuration intentionally:

```bash
cyan init --force
```

The `create` command is an alias for `init`:

```bash
cyan create
```

## Default configuration

The generated configuration uses these default values:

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

### `componentsDir`

The root directory for reusable application components.

Default:

```text
src/components
```

### `uiDir`

The destination for individual UI components.

Default:

```text
src/components/ui
```

For example:

```bash
cyan add accordion
```

copies Accordion source into the UI directory.

### `blocksDir`

The destination for larger reusable page blocks.

Default:

```text
src/components/blocks
```

### `providersDir`

The destination for shared providers and application context.

Default:

```text
src/components/providers
```

### `utilsPath`

The destination of the shared `cn()` class-merging utility.

Default:

```text
src/lib/utils.ts
```

The CLI copies this utility when an installed component imports `@/lib/utils`.

### `cssPath`

The configured location of the application stylesheet.

Default:

```text
src/app/globals.css
```

Component files rely on design tokens and utility classes from the Cyan UI theme. Ensure the required tokens are available in this stylesheet.

### `alias`

The import alias used by copied component source.

Default:

```text
@
```

With the default source structure, the CLI configures:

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

Custom aliases can be stored in `cyan.config.json`, but the current CLI does not automatically configure non-`@` aliases. Configure custom aliases manually in `tsconfig.json` or `jsconfig.json`.

## List available components

List all available categories:

```bash
cyan list
```

Equivalent NPX command:

```bash
npx cyan-ui-library list
```

List only UI components:

```bash
cyan list ui
```

List only blocks:

```bash
cyan list blocks
```

List providers:

```bash
cyan list providers
```

The shorter alias for `list` is:

```bash
cyan ls
```

## Add one component

Add a component by its public documentation name:

```bash
cyan add button
```

Other examples:

```bash
cyan add accordion
cyan add alert
cyan add navigation-menu
cyan add scroll-area
cyan add theme-toggle
```

The CLI resolves public names to internal registry folders when their names differ.

For example:

```text
button          → buttons
context-menu    → contextmenu
navigation-menu → navigationMenu
scroll-area     → scrollArea
theme-toggle    → theme
```

Use the public kebab-case names shown in the documentation and CLI component list.

## Add a category

Install every UI component:

```bash
cyan add ui
```

Install every block:

```bash
cyan add blocks
```

Install the providers category:

```bash
cyan add providers
```

## Add the complete registry

Install UI components, blocks, and providers:

```bash
cyan add components
```

The following command is equivalent:

```bash
cyan add all
```

Adding the complete registry copies many files and may install several dependencies. For most applications, installing only the required components is easier to review and maintain.

## Automatic component dependencies

Some Cyan components depend on other Cyan components or providers.

The CLI resolves known internal dependencies automatically.

Current examples include:

- Calendar installs Dropdown Menu.
- Navigation Menu installs Button.
- Sidebar installs its provider.
- Theme Toggle installs the theme providers.
- Tree View installs Accordion.

You do not need to add these known internal dependencies separately.

## Automatic package installation

After copying source files, the CLI scans imports and collects required external packages.

It ignores framework imports that should already exist, including:

```text
react
react-dom
next
next/image
next/link
next/navigation
next/font/google
```

If a component uses the shared `cn()` utility, the CLI also ensures these packages are available:

```text
clsx
tailwind-merge
```

Missing packages are installed using the detected package manager.

To copy source files without installing dependencies:

```bash
cyan add button --no-install
```

Use this option when dependency installation is handled separately by your team or CI workflow.

## Existing files and overwrite behavior

By default, the CLI does not overwrite a destination that already exists.

If a component is already present, the command reports that it was skipped.

To intentionally replace existing files:

```bash
cyan add button --force
```

Use `--force` carefully. Cyan UI components are source-owned after installation, so overwriting can remove local modifications.

Before forcing an update:

- Commit or back up the current component.
- Review differences between the local and registry versions.
- Confirm local API changes will not be lost.
- Run tests after replacement.

## Verify the installation

After adding a component, verify the result.

### Confirm copied files

Check the directory configured by `uiDir`, `blocksDir`, or `providersDir`.

Example:

```text
src/components/ui/accordion/
```

### Confirm imports

Use the import path shown on the component documentation page.

Example:

```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
```

### Confirm design tokens

Copied components use semantic utility classes such as:

```text
bg-canvas
bg-surface
text-fg
text-fg-muted
border-border
focus-ring-visible
```

Ensure the corresponding tokens exist in your global stylesheet.

### Run project checks

Use your project’s normal commands:

```bash
npm run build
npm run lint
```

Replace `npm` with your package manager where appropriate.

### Test both themes

Verify that backgrounds, text, borders, focus states, disabled states, and overlays remain readable in light and dark mode.

## Troubleshooting

### Command not found

If:

```bash
cyan --help
```

is not available, use:

```bash
npx cyan-ui-library --help
```

### Component not found

Check the current public names:

```bash
cyan list ui
```

Use the public component name exactly as displayed.

### Component already exists

The CLI skips existing files to protect local changes.

Use:

```bash
cyan add <component> --force
```

only when replacement is intentional.

### Import alias error

Confirm `tsconfig.json` or `jsconfig.json` includes:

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

If your project does not use `src`, update both the alias and `cyan.config.json` to match the real structure.

### Missing design styles

If a component renders without the expected colors or spacing, confirm:

- The project includes Tailwind CSS.
- Cyan UI design tokens are available in `globals.css`.
- The global stylesheet is imported by the root layout.
- The component class names were not removed by custom build configuration.

### Dependency installation failed

Run the component command with:

```bash
cyan add <component> --no-install
```

Then install the reported dependencies manually using your package manager.
