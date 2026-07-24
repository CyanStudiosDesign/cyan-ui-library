# Breadcrumb

A lightweight, accessible, and composable breadcrumb navigation system following a compound component architecture to display hierarchical page paths cleanly.

## Installation

```bash
cyan add breadcrumb
```

Manual setup:

- Install the structural layout packages by running: npm install @radix-ui/react-slot lucide-react
- Copy the breadcrumb component file directly into your local components/ui directory.
- Verify that your design system colors correctly expose text-link, text-fg, and focus-ring-visible attributes.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb";
```

## Usage

```tsx
export default function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>
            Dashboard
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `BreadcrumbLink.asChild` | `boolean` | `false` | When active, swaps the base anchor primitive tag framework out for a Radix Slot layer to pass custom layout rules and parameters straight onto custom router links. |
| `BreadcrumbSeparator.children` | `React.ReactNode` | — | Optional slot property used to replace the default vector chevron indicator graphics with custom characters, symbols, or text separators. |
| `BreadcrumbList.className` | `string` | `undefined` | Custom style class string parameter appended onto the internal ordered list wrapper element to configure custom wrapping behaviors, paddings, or grid adjustments. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `@radix-ui/react-slot`, `clsx`, `lucide-react`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Breadcrumb.tsx`, `index.ts`

## Examples

- **Multi-Level Complete Path:** A standard navigation stream demonstrating multiple layout items linked in sequence to represent an explicit product path structure.
- **Collapsed Paths and Custom Separators:** A compressed navigation tree arrangement utilizing an ellipsis spacer panel element alongside custom text separators to handle deep layouts safely.
- **Next.js Slot Link Integration:** Demonstrates slot forwarding mechanics utilizing the asChild property attribute to merge properties natively with custom framework routers.

Interactive examples: [Breadcrumb documentation](/docs/component/breadcrumb).
