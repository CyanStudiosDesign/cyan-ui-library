# Text Area

A multiline text input component that automatically expands its height to fit the text typed inside it, capped at a maximum layout threshold limit.

## Installation

```bash
cyan add text-area
```

Manual setup:

- Copy the textarea component file directly into your local components/ui directory.
- Verify that your local theme definitions include the core border, bg-canvas, and text-fg-muted design token variables.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { TextArea } from "@/components/ui/text-area";
```

## Usage

```tsx
export default function TextareaDemo() {
  return (
    <div className="w-full max-w-xl rounded-xl border border-border bg-surface p-6 mx-auto">
      <TextArea />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `"Type your message here..."` | The ghost background description copy visible in the text block before the user types a value. |
| `className` | `string` | `undefined` | Custom style override strings passed directly onto the underlying HTML textarea element via the standard cn() merge tool. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `TextArea.tsx`, `index.ts`

## Examples

- **Default Text Area Box:** Standard multiline auto-expanding field framework embedded inside an enclosed surface panel canvas.

Interactive examples: [Text Area documentation](/docs/component/text-area).
