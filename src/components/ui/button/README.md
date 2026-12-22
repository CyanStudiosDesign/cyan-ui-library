# Button

An interactive button used to submit forms, open dialogs, or trigger standalone operations across your application.

## Installation

Copy the Button component, `src/lib/cn.ts`, and the shared
[wavy motion files](../../../motion/README.md#wavy-motion).
Use Cyan’s theme tokens and install `clsx` and `tailwind-merge`.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Button } from "@/components/ui/button";
```

## Usage

```tsx
export default function ButtonDemo() {
  return (
    <Button>Save Changes</Button>
  );
}
```

Use `<Button wavy>Save changes</Button>` to add the same hover, compression,
pull, and release spring as Glass Button. A pull does not trigger a click.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "outline" \| "ghost" \| "subtle" \| "danger" \| "link" \| "info" \| "success" \| "warning"` | `"primary"` | Selects the background layout style, outer frame outline, and text accent color parameters. |
| `size` | `"sm" \| "md" \| "lg" \| "icon"` | `"md"` | Controls component proportions, shifting structural values between compact, default medium, large, or square icon paddings. |
| `children` | `React.ReactNode` | — | The string content labels, icons, or custom layout elements placed inside the clickable frame. |
| `wavy` | `boolean` | `false` | Adds the shared hover and press spring, including pull and release. Respects reduced motion. |
| `disabled` | `boolean` | `false` | Stops all click interactions, blocks element focus tabs, and locks the visual presentation in an inactive state. |
| `className` | `string` | `undefined` | Custom style rules appended to the element wrapper layer using the standard cn() template utility. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Shared utilities: `cn` and wavy motion
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Button.tsx`, `index.ts`

## Examples

- **Core Style Variants:** Bundled examples of common structural looks, including primary actions, bordered alternative selections, clean ghosts, and subtle secondary boxes.
- **Status & Link Choices:** A category covering system response buttons such as confirmation states, cautionary tones, info links, or destructive blocks.
- **Sizing Options & Disabled View:** Bundled views displaying size proportions alongside a greyed-out deactivated layout.

Interactive examples: [Button documentation](/docs/component/button).
