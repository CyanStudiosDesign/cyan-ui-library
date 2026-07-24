# Input

A customizable text input component that supports floating structural icons, dynamic error states, and responsive scaling sizes.

## Installation

```bash
cyan add input-group
```

Manual setup:

- Copy the input component file directly into your local components/ui directory.
- Ensure lucide-react is installed in your setup to pass icons into the input structure.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Input } from "@/components/ui/input-group";
```

## Usage

```tsx
export default function InputDemo() {
  return (
    <div className="flex flex-col gap-4 max-w-sm">
      <Input placeholder="Search active deployments..." />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `LucideIcon` | — | Accepts a component reference from your icon library to render a clean indicator emblem pinned inside the field track. |
| `inputSize` | `"sm" \| "md" \| "lg"` | `"md"` | Controls overall box padding scales, font dimensions, outer corner tracking adjustments, and icon offsets. |
| `variant` | `"outline" \| "filled" \| "ghost"` | `"outline"` | Changes background layers and frame parameters, ranging from explicit borders, solid filled grids, or completely transparent backgrounds. |
| `hasError` | `boolean` | `false` | Swaps standard focus halos for a bold red validation layout color, automatically tinting both icons and background fills. |
| `placeholder` | `string` | `"Search..."` | The light text indicator displayed inside the field path while the value remains empty. |
| `className` | `string` | `undefined` | Custom style rules passed directly onto the underlying HTML input tag wrapper using the standard cn() utility tool. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `InputGroup.tsx`, `index.ts`

## Examples

- **Default Search Field Input:** Standard state-controlled input block configured with a clean floating lookup glass icon indicator.
- **Visual Background Themes:** Demonstrates individual theme options covering classic outline profiles, solid backdrop tints, or clear transparent ghost inputs.
- **Sizing Frameworks & Error Handling:** Displays separate vertical blocks testing compact sizing dimensions alongside validation alerts and disabled layout nodes.

Interactive examples: [Input documentation](/docs/component/input-group).
