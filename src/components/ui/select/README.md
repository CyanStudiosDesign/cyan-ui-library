# Select

A clean selection box dropdown menu built with modular components. It automatically routes choices back to the parent container when an options row is clicked.

## Installation

```bash
cyan add select
```

Manual setup:

- Copy the select root, select-group, and select-item files directly into your local components/ui directory.
- Verify lucide-react is installed in your setup to support your chevron dropdown arrow animations.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Select } from "@/components/ui/select";
```

## Usage

```tsx
import { Select, SelectGroup, SelectItem } from "@/components/ui/select";

export default function SelectDemo() {
  return (
    <Select title="Select your favorite snack">
      <SelectGroup title="Fruits">
        <SelectItem>Apple</SelectItem>
        <SelectItem>Mango</SelectItem>
        <SelectItem>Banana</SelectItem>
      </SelectGroup>
      <SelectGroup title="Veggies" showDivider={false}>
        <SelectItem>Carrot</SelectItem>
        <SelectItem>Broccoli</SelectItem>
      </SelectGroup>
    </Select>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The initial placeholder string written inside the box trigger button before any choice has been highlighted. |
| `value` | `string` | — | Controls the selected option. |
| `onValueChange` | `(value: string) => void` | — | Receives the new option value. |
| `pressAnimation` | `boolean` | `true` | Adds a squish and rebound to the trigger when pressed. |
| `id` | `string` | — | ID of the trigger, for associating an external label. |
| `SelectItem.value` | `string` | Item text | The value returned when the item is selected. |
| `SelectGroup.title` | `string` | — | The category header title text drawn in tiny capital letters to group and describe a nested sub-cluster of choices. |
| `SelectGroup.showDivider` | `boolean` | `false` | When turned on, draws a thin horizontal divider line underneath that specific section block to separate it from following rows. |

## Accessibility

Use the arrow keys to open the list and move between options, Enter or Space to select, and Escape to close. The trigger respects reduced motion. Set `pressAnimation={false}` to turn off its squish.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Select.tsx`, `SelectGroup.tsx`, `SelectItems.tsx`, `index.ts`

## Examples

- **Default Snacks Picker:** Standard dropdown selection layout featuring section grouping thresholds for food categories.
- **Geographical Regional Picker:** An organizational layout isolating countries into distinct continental sub-groups using explicit horizontal boundary lines.
- **Engineering Stack Selector:** A developer-focused menu sorting architecture pipelines into frontend frameworks and backend runtimes.

Interactive examples: [Select documentation](/docs/component/select).
