# Command Tabs

Squary wavy-spring command switcher block with copyable CLI snippets and optional status output lines.

## Installation

Copy `src/components/blocks/command-tabs` into your project, or install via `cyan ui command-tabs`.

## Import

```tsx
import { CommandTabs } from "@/components/blocks/command-tabs";
```

## Usage

```tsx
import { CommandTabs } from "@/components/blocks/command-tabs";

export default function Example() {
  return <CommandTabs />;
}
```

## API

`CommandTabsProps` supports `items`, `value`, `defaultValue`, `onValueChange`, `hoverPreview`, `smoothness`, `tabRadius`, `prompt`, `showCopy`, and `volume`.

## Accessibility

Uses `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`, and `aria-labelledby`, and respects `prefers-reduced-motion`.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Packages: `lucide-react`, `clsx`, `tailwind-merge`
- Utilities: `src/lib/cn.ts`, `src/lib/animate.tsx`, `src/lib/sound-engine.ts`, `src/motion/wavy.ts`

## Examples

- Default multi-target CLI/MCP command switcher.
- Hover-preview variant with tighter squary corner radius.
