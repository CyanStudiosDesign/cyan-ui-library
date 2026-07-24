# Field Label

A simple text label for form inputs. It connects directly with inputs using native HTML attributes to help screen readers and ensure proper spacing across all your forms.

## Installation

```bash
cyan add field-label
```

Manual setup:

- Copy the field-label component file directly into your local components/ui directory.
- Ensure your global theme definitions include the core text-fg system color variable mapping.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { FieldLabel } from "@/components/ui/field-label";
```

## Usage

```tsx
export default function FieldLabelDemo() {
  return (
    <div className="w-full max-w-sm space-y-1.5 p-4 bg-surface border border-border rounded-xl shadow-sm">
      <FieldLabel htmlFor="user-email">Email Address</FieldLabel>
      <input
        id="user-email"
        type="email"
        placeholder="name@example.com"
        className="w-full border border-border bg-canvas rounded-md px-3 py-2 text-sm text-fg outline-none focus:border-primary transition-colors"
      />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `htmlFor` | `string` | — | The unique ID of the input field this label belongs to. Clicking the text will automatically place focus onto that linked element. |
| `children` | `React.ReactNode` | — | The string text, description, or indicator symbols to display inside the label boundary. |
| `className` | `string` | `undefined` | Custom style rules appended to the element wrapper layer using the standard cn() template utility. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `FieldLabel.tsx`, `index.ts`

## Examples

- **Form Field Pairings:** Bundled layouts showing standard text input fields alongside custom utility styling variants.

Interactive examples: [Field Label documentation](/docs/component/field-label).
