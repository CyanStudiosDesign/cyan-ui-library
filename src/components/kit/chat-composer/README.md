# Chat Composer

Composable chat input bar with a detached circular attach button, audio-to-send morphing button, wavy auto-expansion, and optional Liquid Glass refraction.

## Installation

```bash
cyan ui chat-composer
```

## Import

```tsx
import {
  ChatComposer,
  ChatComposerAttachButton,
  ChatComposerActionButton,
} from "@/components/kit/chat-composer";
```

## Usage

```tsx
<ChatComposer placeholder="Ask Deckster" wavy liquid onSend={(msg) => console.log(msg)} />
```

## Examples

```tsx
<ChatComposer
  placeholder="Ask anything"
  wavy
  actionsSlot={<span className="text-xs text-fg-muted">GPT-5</span>}
/>
```

## API

- `wavy` (`boolean`): Enables wavy spring expansion and tactile button bounce. Defaults to `true`.
- `liquid` (`boolean`): Enables Liquid Glass refraction via `GlassLayer`. Defaults to `false`.
- `showAttach` (`boolean`): Displays the detached `+` button. Defaults to `true`.
- `actionsSlot` / `footerSlot` (`ReactNode`): Composable slots for custom inline or footer controls.
- `onSend`, `onVoiceClick`, `onAttachClick`: Event callbacks.

## Accessibility

Uses semantic `<textarea>` and `<button>` elements with `aria-label`s, `Enter` to submit (`Shift+Enter` for newline), and `prefers-reduced-motion` support.

## Dependencies

- `lucide-react`
- `clsx`
- `tailwind-merge`
