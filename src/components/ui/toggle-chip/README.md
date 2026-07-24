# Toggle Chip

A compact button tag that flips between selected and unselected states, ideal for building dashboard filter rows, categories, or tag selection metrics.

## Installation

```bash
cyan add toggle-chip
```

Manual setup:

- Copy the toggle-chip component file directly into your local components/ui directory.
- Verify your Tailwind preset variables map your semantic canvas background and text tokens cleanly.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { ToggleChip } from "@/components/ui/toggle-chip";
```

## Usage

```tsx
import { ToggleChip } from "@/components/ui/toggle-chip";

export default function ToggleChipDemo() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="flex flex-wrap gap-3 p-6 bg-surface border border-border rounded-xl shadow-sm justify-center">
        <ToggleChip
          ariaLabel="Filter Technology"
          label="Technology"
          icon={<Cpu className="w-4 h-4" />}
          defaultChecked
        />
      </div>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | — | The accessibility label announced by screen reader programs describing the choice target. |
| `label` | `string` | — | The descriptive text string shown inside the chip boundary layer. |
| `icon` | `ReactElement` | — | An optional vector icon element passed into the chip layout, automatically tinted and scaled according to selection state. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Controls the structural padding size, font scales, and inside icon dimensions of the chip element. |
| `variant` | `"secondary" \| "no_outline"` | `"secondary"` | Alters the border design rules, switching between a distinct structural frame outline or a modern flat look. |
| `defaultChecked` | `boolean` | `false` | Determines whether the pill or chip starts out pre-selected when initialized on the page. |
| `disabled` | `boolean` | `false` | Locks out toggle clicks, turns down opacity weight, and drops background layout visibility to highlight inactive choices. |
| `onChange` | `(checked: boolean) => void` | — | A callback execution function triggered immediately when a user toggles the selection state, returning the updated boolean flag. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `ToggleChip.tsx`, `index.ts`

## Examples

- **Default Category Selection Filter:** Standard category rows testing predefined selections alongside locked disabled choice formats.
- **State-Driven Active Categories:** A completely controlled array matrix binding selection pipelines to shared state-handling hook rules.

Interactive examples: [Toggle Chip documentation](/docs/component/toggle-chip).
