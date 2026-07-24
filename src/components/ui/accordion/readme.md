# Accordion

A clean layout tool for creating collapsible menus. Perfect for FAQs, nested settings, or hiding long text areas to save space on your page.

## Installation

```bash
cyan add accordion
```

Manual setup:

- Copy the accordion component files into your UI directory.
- Import the accordion components from the accordion index file.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Accordion } from "@/components/ui/accordion";
```

## Usage

```tsx
export default function AccordionDemo() {
  return (
    <Accordion
      type="single"
      defaultValue="shipping"
    >
      <AccordionItem value="shipping">
        <AccordionTrigger>
          How does shipping work?
        </AccordionTrigger>

        <AccordionContent>
          Orders are packed within 24 hours, and tracking details
          are shared by email.
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="returns">
        <AccordionTrigger>
          Can I return my order?
        </AccordionTrigger>

        <AccordionContent>
          You can return unused items within 30 days of delivery.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | `"single"` | Decides whether users can open just one section at a time or expand multiple sections simultaneously. |
| `defaultValue` | `string \| string[]` | `undefined` | Chooses which section(s) should start open on page load. Pass a single string ID for 'single' mode, or a list of IDs for 'multiple' mode. |
| `children` | `React.ReactNode` | — | The collection of AccordionItem structures wrapped up within this container. |
| `className` | `string` | `undefined` | Custom CSS classes to style or change the outer borders, background colors, and alignment of the entire accordion container. |
| `AccordionItem.value` | `string` | — | A strict unique label or ID matching this specific section. Tells the layout controller which piece is open or closed. |
| `AccordionTrigger.disabled` | `boolean` | `false` | When switched on, it greys out the tab title and stops clicks from expanding or collapsing that box. |
| `AccordionTrigger.icon` | `React.ReactNode \| ({ isOpen }) => React.ReactNode` | `undefined` | Optional static icon or render function for complete control over the trigger icon. |
| `AccordionTrigger.openIcon` | `React.ReactNode` | `undefined` | Icon shown when the accordion item is open. Falls back to the default plus/minus icon pair when omitted. |
| `AccordionTrigger.closedIcon` | `React.ReactNode` | `undefined` | Icon shown when the accordion item is closed. Falls back to the default plus/minus icon pair when omitted. |
| `AccordionTrigger.hideIcon` | `boolean` | `false` | Removes the icon area for projects that need a text-only accordion trigger. |
| `AccordionTrigger.iconClassName` | `string` | `undefined` | Adds classes to the icon wrapper. The icon inherits the trigger text color by default. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Accordion.tsx`, `AccordionContent.tsx`, `AccordionItem.tsx`, `AccordionTrigger.tsx`, `index.ts`

## Examples

- **Single Open Mode:** Only one section can be open at a time. Opening a new one automatically shuts the previous one.
- **Multiple Open Mode:** Allows users to expand as many rows as they want simultaneously.
- **Nested Trees:** Supports accordion trees inside accordion content. Nested roots receive indentation by default.
- **Completely Closed:** Keeps everything cleanly tucked away and shows custom open and closed icons on the trigger.
- **Disabled Option:** Locks a section completely so users cannot click or look inside it.

Interactive examples: [Accordion documentation](/docs/component/accordion).
