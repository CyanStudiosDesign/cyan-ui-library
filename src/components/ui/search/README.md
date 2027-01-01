# Search

A single-object morphing search button (`Search` / `Seek`) that compresses on press and springs open into a pill search field with subtle magnetic cursor lean.

## Installation

```bash
cyan ui search
```

## Import

```tsx
import { Search } from "@/components/ui/search";
```

## Usage

```tsx
const [query, setQuery] = useState("");

<Search
  value={query}
  onValueChange={setQuery}
  placeholder="Search components..."
/>
```

## Examples

### Tuned Spring & Magnetic Lean

```tsx
<Search give={65} spring={35} width={280} corner={24} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `-` | Controlled search query value. |
| `defaultValue` | `string` | `""` | Initial query for uncontrolled usage. |
| `onValueChange` | `(value: string) => void` | `-` | Callback fired when the query changes. |
| `placeholder` | `string` | `"Search"` | Placeholder text shown when open. |
| `give` | `number` | `50` | Cursor magnet strength (`0–100`). |
| `spring` | `number` | `20` | Width spring snappiness (`0–100`). |
| `width` | `number` | `260` | Expanded width in pixels. |
| `corner` | `number` | `24` | Pill corner radius (`0–24`). |

## Accessibility

- Supports `Escape` to clear the query and collapse the field.
- Respects `prefers-reduced-motion: reduce` by snapping width transitions immediately and disabling magnetic lean.

## Dependencies

- `clsx`
- `tailwind-merge`
