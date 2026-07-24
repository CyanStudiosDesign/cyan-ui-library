# Field

A composable form field system that provides consistent structure for labels, descriptions, content regions and validation messages while maintaining accessibility relationships.

## Installation

```bash
cyan add field
```

Manual setup:

- Copy the Field component files into your components/field directory.
- Import the Field primitives from the package index file.
- Wrap related form elements within a Field component to automatically share context and accessibility identifiers.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Field } from "@/components/ui/field";
```

## Usage

```tsx
<Field id="email">
  <FieldTitle>Email Address</FieldTitle>

  <FieldContent>
    <input
      id="email"
      type="email"
      placeholder="john@example.com"
      className="w-full rounded-md border border-border px-3 py-2"
    />
  </FieldContent>

  <FieldDescription>
    We'll use this email to contact you.
  </FieldDescription>
</Field>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Field.id` | `string` | `undefined` | Unique identifier used to associate labels, descriptions and error messages with field content. |
| `Field.error` | `string` | `undefined` | Validation message displayed through FieldError when present. |
| `Field.className` | `string` | `undefined` | Additional utility classes applied to the root Field container. |
| `FieldTitle.className` | `string` | `undefined` | Additional classes applied to the label element. |
| `FieldContent.className` | `string` | `undefined` | Additional classes applied to the content wrapper element. |
| `FieldDescription.className` | `string` | `undefined` | Additional classes applied to the helper text element. |
| `FieldError.className` | `string` | `undefined` | Additional classes applied to the error message element. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `Field.tsx`, `FieldContent.tsx`, `FieldDescription.tsx`, `FieldError.tsx`, `FieldTitle.tsx`, `index.ts`

## Examples

- **Basic Field:** Displays a label, content region and helper description using the shared Field context.
- **Field Validation:** Shows validation feedback using FieldError while maintaining consistent field structure.

Interactive examples: [Field documentation](/docs/component/field).
