# InputLabel

Outlined text field with a floating label. The label rests inside the field like a
placeholder, then glides onto the top border (cutting a notch in it) when the field is
focused or has a value.

## Installation

Copy `src/components/ui/input-label` and `src/lib/cn.ts`. Use Cyan’s
Tailwind CSS setup and install `clsx` and `tailwind-merge`. Configure
the `@/` alias to resolve to `src/`.

## Import

```tsx
import { InputLabel } from "@/components/ui/input-label";
```

## Usage

```tsx
<InputLabel label="Email" type="email" autoComplete="email" />;
```

## API

Everything a native `<input>` accepts, plus:

| Prop             | Type                    | Default  | Description                                                  |
| ---------------- | ----------------------- | -------- | ------------------------------------------------------------ |
| `label`          | `ReactNode`             | required | The label. Also the field's accessible name.                 |
| `size`           | `"sm" \| "md" \| "lg"`  | `"md"`   | Field height: 40, 48 or 56 px.                               |
| `invalid`        | `boolean`               | `false`  | Danger border and label; sets `aria-invalid`.                |
| `alwaysFloat`    | `boolean`               | `false`  | Keeps the label on the border even when empty and unfocused. |
| `placeholder`    | `string`                | —        | Shown only once the label has floated.                       |
| `className`      | `string`                | —        | Classes for the wrapper.                                     |
| `inputClassName` | `string`                | —        | Classes for the `<input>`.                                   |
| `ref`            | `Ref<HTMLInputElement>` | —        | Forwarded to the input.                                      |

## Notes

- **State is pure CSS** through Tailwind `peer` variants (`:focus`, `:placeholder-shown`, autofill), so it works
  controlled, uncontrolled and with browser autofill. No `"use client"` is needed.
- **Notch colour.** The floated label paints `--input-label-bg` over the border, default
  `var(--canvas)`. On another surface set it: `className="[--input-label-bg:var(--surface)]"`.
- Date, time and file inputs always show something, so give them `alwaysFloat`.
- **Theme tokens used:** `--canvas`, `--fg`, `--fg-muted`, `--fg-subtle`, `--border-strong`,
  `--border-disabled`, `--danger`, `--radius`.
- **Accessibility:** a real `<label htmlFor>` and `<input>`; focus is shown by the border
  going to full contrast and thickening to 2px. Motion is removed under
  `prefers-reduced-motion`.

## Accessibility

The label is connected to the input through its ID. `invalid` sets
`aria-invalid`, and `disabled` uses native input behavior. Label motion
respects reduced motion.

## Dependencies

React, Tailwind CSS, Cyan theme tokens, and the `cn` utility with `clsx`
and `tailwind-merge`.

## Examples

The docs preview includes email, placeholder, invalid, and disabled fields.
Open `/docs/component/input-label`.
