# Text Type

Typewriter text animation that cycles through phrases with configurable typing speed, deleting speed, pause duration, and blinking cursor.

## Installation

```bash
cyan ui text-type
```

## Import

```tsx
import { TextType } from "@/components/text/text-type";
```

## Usage

```tsx
<TextType
  text={["Fluid motion.", "Soft sound.", "Tactile feedback."]}
  className="text-2xl font-semibold tracking-tight text-fg"
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string \| string[]` | - | Phrase or array of phrases to type. |
| `typingSpeed` | `number` | `65` | Milliseconds per character when typing. |
| `deletingSpeed` | `number` | `35` | Milliseconds per character when deleting. |
| `pauseDuration` | `number` | `1600` | Delay before deleting a completed phrase. |
| `loop` | `boolean` | `true` | Cycles through phrases continuously. |
| `showCursor` | `boolean` | `true` | Shows a blinking cursor after the text. |

## Accessibility

Renders the full static phrase immediately when `prefers-reduced-motion` is enabled, and marks the decorative cursor `aria-hidden="true"`.

## Dependencies

- Runtime packages: `clsx`, `tailwind-merge`
- Source files: `TextType.tsx`, `index.ts`

## Examples

- **Default:** Multi-phrase typewriter loop with blinking cursor.
