# Terminal Code

A reusable install command block with package manager selection, copy feedback, custom commands, and keyboard shortcuts.

## Installation

```bash
cyan add terminal-code
```

Manual setup:

- Copy the terminal-code block folder into your local components/blocks directory.
- Ensure your global CSS tokens and focus-ring-visible utility are available.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { TerminalCode } from "@/components/blocks/terminal-code";
```

## Usage

```tsx
import { TerminalCode } from "@/components/blocks/terminal-code";

export default function TerminalCodeDemo() {
  return <TerminalCode />;
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `undefined` | Optional heading rendered only when showHeader is true. |
| `description` | `ReactNode` | `undefined` | Optional helper copy rendered only when showHeader is true. |
| `showHeader` | `boolean` | `false` | Controls whether the optional title and description render. |
| `inverted` | `boolean` | `false` | Switches the block to inverse token colors for dark surfaces. |
| `commandGroups` | `TerminalCodeCommandGroup[]` | `default CLI groups` | Command tab model. Each group maps package manager values to command strings. |
| `packageManagers` | `TerminalCodePackageManager[]` | `npm, yarn, pnpm, bun` | Package manager options used by the command menu. |
| `defaultGroup` | `string` | `first group` | Initial selected command group. |
| `defaultPackageManager` | `string` | `first package manager` | Initial selected package manager. |
| `showShortcuts` | `boolean` | `false` | Controls whether keyboard shortcut hints are displayed. |
| `onCopy` | `(command: string) => void` | `undefined` | Called after a command is copied. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `TerminalCode.tsx`, `index.ts`

## Examples

- **Default Block:** A ready-to-use install/init command panel without page-level copy baked in.
- **Custom Commands:** Pass your own command groups and package managers to reuse the block across projects.

Interactive examples: [Terminal Code documentation](/docs/component/terminal-code).
