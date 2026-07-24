# Calendar

An interactive date picker that lets users navigate months, jump to specific years, and click to select a single date, multiple dates, or a continuous date range.

## Installation

```bash
cyan add calendar
```

Manual setup:

- Install the icon library package by running: npm install lucide-react
- Copy the calendar component files directly into your local components/ui directory.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Calendar } from "@/components/ui/calendar";
```

## Usage

```tsx
export default function CalendarDemo() {
  return (
    <Calendar mode="single" />
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `"single" \| "multiple" \| "range"` | `"single"` | Controls how dates are highlighted and collected. Switch between a single item selection, scattered list updates, or continuous bounding pools. |
| `value` | `Date \| Date[] \| { from: Date; to?: Date; }` | `undefined` | The current controlled date data snapshot passed into the engine. Its data shape must align with your chosen operation mode. |
| `onChange` | `(value: any) => void` | `undefined` | A callback function triggered whenever a user highlights a square day node, returning the fresh selection values. |
| `defaultValue` | `Date \| Date[] \| { from: Date; to?: Date; }` | `undefined` | Sets the initial state on first page render when operating in uncontrolled mode. |
| `minDate` | `Date` | `undefined` | Locks down past selections. Any calendar dates earlier than this point turn gray and reject click entries. |
| `maxDate` | `Date` | `undefined` | Locks down future selections. Any grid elements beyond this marker are labeled invalid and deactivated. |
| `showOutsideDays` | `boolean` | `false` | When turned on, displays the trailing and leading edge tail days belonging to adjacent months in the current grid view. |
| `weekStartsOn` | `0 \| 1` | `0` | Configures the index layout order of the weekday column row. Pass 0 to begin columns on Sunday, or 1 to begin on Monday. |
| `classNames` | `object` | `undefined` | A comprehensive collection of styling slots (like months, day_selected, day_today, day_disabled) to inject custom CSS styles directly into targeted sub-nodes. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Components: `dropdown-menu`
- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Calendar.tsx`, `index.ts`

## Examples

- **Default Calendar Layout:** Standard base rendering configured for singular day tracking.
- **Custom Week Transitions:** Calendar setup that starts the week structure on Mondays and hides external month trailing dates.
- **Date Selection Constraints:** Restricts active interactions to a rolling timeline frame starting from today through the upcoming two months.
- **Range Selection Format:** Enables continuous track highlights spanning custom starting and endpoint bounding ranges.
- **Multiple Month Grids:** Expands the layout canvas horizontally to allow panoramic view selections over broad timelines.

Interactive examples: [Calendar documentation](/docs/component/calendar).
