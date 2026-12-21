# Key Reveal

Keep an authorized value masked until the viewer reveals or copies it. Masking
does not secure data already sent to the browser.
Each character occupies the same slot in both states, and only the masked
middle animates on reveal.

## Installation

Copy `src/components/ui/key-reveal`, `src/components/ui/tooltip`,
`src/components/text/split-text`, `src/motion`, and `src/lib/cn.ts`,
preserving their relative paths. Set `@/` to resolve to `src/` and use
Cyan's theme tokens from `src/app/globals.css`.

## Import

```tsx
import { KeyReveal, type KeyRevealProps } from "@/components/ui/key-reveal";
```

## Usage

```tsx
<KeyReveal value="rb_demo_9Vx2Lm74" label="Demo API key" />
```

Use copy callbacks from a client component. The browser clipboard requires a
secure context, such as HTTPS or localhost.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `"rb_demo_9Vx2Lm74"` | Value to display and copy. An empty value disables both buttons. |
| `label` | `string` | `"API key"` | Accessible field and action label. |
| `reveal` | `"toggle" \| "hold"` | `"toggle"` | Reveal until dismissed or only while pressed. |
| `visibleStart` | `number` | `3` | Characters visible at the start. At least one character stays masked. |
| `visibleEnd` | `number` | `4` | Characters visible at the end after allocating the start. |
| `width` | `number \| string` | `"22rem"` | Pixel or CSS width, capped by available space. |
| `radius` | `number \| string` | `var(--radius)` | Pixel or CSS radius. |
| `copyable` | `boolean` | `true` | Show the button that copies the full value. |
| `showIcon` | `boolean` | `true` | Show the leading key icon. |
| `disabled` | `boolean` | `false` | Disable reveal and copy. |
| `hideAfter` | `number` | `5000` | Maximum reveal time in milliseconds. Set to `0` to turn off the timer. |
| `onCopy` | `() => void` | — | Called after a successful clipboard write. |
| `onCopyError` | `(error: unknown) => void` | — | Called if writing to the clipboard fails. |
| `className` | `string` | — | Classes for the root element. |

## Accessibility

Use Enter or Space to activate the reveal button. In hold mode, release the
key or pointer to mask the value again. Assistive technology that sends a
single activation can reveal or hide the value without holding. Escape,
window blur, or hiding the tab masks the value in either mode. Clipboard
feedback is announced, and SplitText respects reduced motion.

## Dependencies

- React, CSS modules, Cyan theme tokens, SplitText, and Cyan's motion helpers.
- Tooltip uses Cyan's `cn` helper, `clsx`, and `tailwind-merge`.

## Examples

```tsx
<KeyReveal
  value="cyan_demo_p3G7qT2c"
  label="Demo token"
  reveal="hold"
  visibleStart={0}
  visibleEnd={4}
  copyable={false}
  width="20rem"
  radius="var(--radius-full)"
/>
```
