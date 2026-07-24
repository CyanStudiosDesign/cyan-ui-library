# Typography

A clean design system text wrapper that matches variant keys to semantic HTML tags and corresponding typography tokens.

## Installation

```bash
cyan add typography
```

Manual setup:

- Copy the typography primitive component file into your components/ui directory structure.
- Verify that your global CSS theme contains mappings for text weights, text sizes, and design system color tokens.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Text } from "@/components/ui/typography";
```

## Usage

```tsx
import { Text } from "@/components/ui/typography";

export default function TypographyDemo() {
  return (
    <div className="space-y-4 max-w-xl p-6 bg-surface border border-border rounded-xl shadow-sm mx-auto">
      <Text variant="overline">Platform Architecture Documentation</Text>
      <Text variant="h1">Typography Guide Matrix</Text>
      <Text variant="lead">
        Configure system text scales using central design tokens to enforce clean line-height and typographic hierarchies across layouts.
      </Text>
      <Text variant="para">
        This standard paragraph supports embedded nodes such as <Text variant="code">cyan add typography</Text> or keyboard layout tags like <Text variant="kbd">⌘ K</Text> seamlessly inline.
      </Text>
      <Text variant="blockquote">
        "Consistently structured text blocks drastically enhance developer scannability and user text comprehension."
      </Text>
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"h1" \| "h2" \| "h3" \| "h4" \| "lead" \| "para" \| "muted" \| "small" \| "caption" \| "label" \| "overline" \| "link" \| "code" \| "kbd" \| "strong" \| "error" \| "success" \| "blockquote"` | `"para"` | Controls the specific HTML tag mapping configuration and applies matching typographic line styles. |
| `className` | `string` | `undefined` | Custom inline class names forwarded to adjust text alignments, responsive sizes, line limits, or color details via the cn() utility tool. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Typography.tsx`, `index.ts`

## Examples

- **Typographic Layout Hierarchy:** Bundled layouts displaying composable structural text blocks pairing overlines, headings, paragraphs, and inline text variations.

Interactive examples: [Typography documentation](/docs/component/typography).
