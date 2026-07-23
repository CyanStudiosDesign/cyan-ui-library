---
title: Installation
description: Choose how you want to run Cyan UI commands.
---

## Choose a command style

Cyan UI copies component source into your project. You can use it in either of
these ways:

- Use `npx cyan-ui-library@latest` for every command.
- Install the CLI once and use the shorter `cyan` command.

Both paths install the same components. Pick the one that matches how often you
expect to use the library.

## Use npx

Use this path when you want one-off commands without installing the CLI
globally.

```bash
npx cyan-ui-library@latest init
npx cyan-ui-library@latest add button
```

## Install cyan

Use this path when you want shorter commands while working across projects.

```bash
npm install -g cyan-ui-library@latest
cyan init
cyan add button
```

## What matters

Run commands from the root of your React or Next.js project. Initialization
creates `cyan.config.json`, and each `add` command copies the selected component
source into your configured component folder.

For the full command reference, use:

```bash
cyan --help
```
