# Footer

A reusable footer block with responsive accordion link groups, desktop columns, a studio CTA card, social links, and legal navigation.

## Installation

```bash
cyan add footer
```

Manual setup:

- Copy the footer block folder into your local components/blocks directory.
- Ensure Accordion and the global token utilities are available in your project.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Footer } from "@/components/blocks/footer";
```

## Usage

```tsx
import { Footer } from "@/components/blocks/footer";

export default function FooterDemo() {
  return <Footer />;
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inverse` | `boolean` | `false` | Flips the footer to the opposite theme token palette. |
| `inverted` | `boolean` | `undefined` | Backward-compatible alias for inverse. |
| `logo` | `ReactNode` | `undefined` | Custom logo content rendered in the left brand slot. |
| `logoSrc` | `string` | `undefined` | Image source for the logo. When omitted, a text fallback is rendered. |
| `columns / footerData` | `FooterColumn[]` | `default columns` | Responsive link groups. footerData is supported as an alias from the original snippet. |
| `studioCard` | `{ name: string; description: string; link: string }` | `Cyan UI card` | Large call-to-action card shown near the social links. |
| `socialLinks / iconsLink` | `{ linkedIn?: string; x?: string; X?: string; instagram?: string }` | `{}` | Social profile links. iconsLink is supported as an alias from the original snippet. |
| `legalLinks` | `FooterLink[]` | `Privacy, Terms, License` | Legal links rendered in the bottom row. |
| `fontClassName` | `string` | `undefined` | Optional font class for matching the source design without coupling the block to a framework font loader. |
| `headingFontClassName` | `string` | `undefined` | Optional font class applied to the studio card heading. |
| `linkComponent` | `React.ElementType` | `"a"` | Overrides native anchors with a router adapter that accepts `href`. |
| `copyrightText` | `string` | `current year copyright` | Small copyright text rendered under the legal links. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Components: `accordion`
- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Footer.tsx`, `index.ts`

## Examples

- **Default Footer:** A full footer with responsive link groups, social buttons, and legal links.
- **Custom Data:** Pass custom columns, logo content, studio card data, and social links.

Interactive examples: [Footer documentation](/docs/component/footer).
