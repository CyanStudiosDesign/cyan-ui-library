---
title: Introduction
description: Cyan UI is a source-based component library for building polished React and Next.js interfaces with components you fully own.
---

## What Cyan UI Is

Cyan UI gives you reusable UI components, animated text components, larger page
blocks, providers, design tokens, examples, and documentation for React and
Next.js projects.

It works like a component library, but the components do not stay hidden inside
`node_modules`. When you add something, Cyan copies the source into your app.
From that point on, the component belongs to your project.

## Why It Exists

Most teams want a strong starting point without giving up control. Cyan UI is
built for that middle ground.

You get components that are already shaped around accessibility, keyboard
behavior, theming, reusable props, and clean examples. You also get the freedom
to inspect the code, tune the styling, change the API, or adapt the behavior for
your product.

## How It Works

You choose a component from the docs, then run a command such as:

```bash
cyan add button
```

The CLI copies the component source into your configured folder, adds shared
utilities when needed, and installs any missing external packages. You can also
run the same commands with `npx` if you do not want to install the CLI globally.

## What You Own

After a component is copied, it is normal application code.

- Keep the default design when it fits.
- Change the styling when your product needs it.
- Extend props for product-specific behavior.
- Add tests around the copied source.
- Review changes before overwriting local edits.

Cyan UI gives you the starting point. Your app keeps the final implementation.

## Design Foundation

Components are built on semantic tokens from `globals.css`, not hardcoded visual
values. Classes such as `bg-canvas`, `bg-surface`, `text-fg`,
`text-fg-muted`, `border-border`, and `rounded-radius` describe the role of a
style instead of locking it to one theme.

That is why the same component can work across light mode, dark mode, and custom
themes without rewriting every component.

## What To Install

Install only what you need.

- Use UI components for controls such as buttons, dialogs, accordions, selects,
  tooltips, and forms.
- Use blocks for larger composed sections such as footers, tables, tabs, and
  terminal-style callouts.
- Use text and animate components when a page needs motion, counters, rotating
  text, split text, or circular text effects.

You do not need to install the whole library to use one component.

## Before You Start

You only need a React or Next.js project, a package manager, and a global
stylesheet where Cyan UI tokens can live. The installation page lets you choose
between the one-off `npx` command style and the shorter global `cyan` command.
