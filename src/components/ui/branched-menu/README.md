# Branched Menu

A collapsible selection menu with a moving line on its trunk and branches.

## Installation

Copy `src/components/ui/branched-menu` and use Cyan's theme tokens.

## Import

```tsx
import { BranchedMenu } from "@/components/ui/branched-menu";
```

## Usage

```tsx
<BranchedMenu
  defaultOpen={0}
  defaultActive="intro"
  items={[{ label: "Guides", children: [{ value: "intro", label: "Introduction" }] }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly BranchedMenuItem[]` | `Demo sections` | Sections and selectable rows. Child rows can include React icons. |
| `defaultOpen` | `number \| readonly number[]` | `1` | Index or indices of sections open on mount. |
| `defaultActive` | `string` | `"buttons"` | Initially selected row value. |
| `activeValue` | `string` | — | Controls the current value. Changing it opens its section. |
| `BranchedMenuChild.href` | `string` | — | Render a child as a navigation link. |
| `onLinkClick` | `(event: MouseEvent<HTMLAnchorElement>, item: BranchedMenuChild) => void` | — | Handles an ordinary link click for client-side navigation. |
| `onSelect` | `(value: string, item: BranchedMenuChild \| BranchedMenuItem) => void` | — | Runs when the selected row changes. |
| `onToggle` | `(index: number, open: boolean) => void` | — | Runs when a section opens or closes. |
| `color` | `string` | `var(--color-fg)` | Menu text color. |
| `accentColor` | `string` | `var(--color-fg)` | Active row and selection line color. |
| `lineColor` | `string` | `Theme blend` | Color of the resting trunk and branches. |
| `width` | `number` | `300` | Menu width in pixels. |
| `rowHeight` | `number` | `40` | Row height in pixels. |
| `indent` | `number` | `34` | Width of the child branch in pixels. |
| `trunk` | `number` | `16` | Spacing between the trunk and the section button, in pixels. |
| `radius` | `number` | `Theme radius` | Row corner radius in pixels. |
| `lineWidth` | `number` | `2` | Line thickness in pixels. |
| `fontSize` | `number` | `15` | Text size in pixels. |
| `drawDuration` | `number` | `180` | Selection line travel time in milliseconds. |
| `foldDuration` | `number` | `220` | Collapse and expand time in milliseconds. |
| `className` | `string` | — | Classes passed to the root. |

## Accessibility

Use Tab to move between visible buttons and Enter or Space to open a section
or select a row. The menu announces expanded sections and the current item.
Reduced motion removes the line and disclosure transitions.

## Dependencies

React, CSS modules, and Cyan theme tokens. Child icons accept React elements.

## Examples

The component's docs include a Customize panel for adjusting the layout and
animation timing.
