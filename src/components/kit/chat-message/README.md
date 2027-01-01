# Message & Reactions

A composable chat message system (`ChatThread`, `ChatMessage`, `ChatMessageAvatar`, `ChatBubble`, `ChatMessageText`, `ChatMessageTimestamp`) where any `ChatBubble` can morph into an emoji reaction picker and fly reactions down to rolling-count chips.

## Installation

```bash
cyan ui chat-message
```

## Import

```tsx
import {
  ChatThread,
  ChatMessage,
  ChatMessageAvatar,
  ChatBubble,
  ChatMessageText,
  ChatMessageTimestamp,
} from "@/components/kit/chat-message";
```

## Usage

```tsx
<ChatThread>
  <ChatMessage from="peer">
    <ChatMessageAvatar name="Alex" />
    <ChatBubble
      from="peer"
      initialReactions={[{ e: "🚀", n: 3 }, { e: "🔥", n: 2 }]}
    >
      <ChatMessageText>Shipped the new onboarding flow</ChatMessageText>
    </ChatBubble>
  </ChatMessage>
</ChatThread>
```

## Examples

### Morphing Reactions

Click `+` below any `ChatBubble` to morph the bubble itself into the reaction picker, then pick an emoji to launch it to its chip.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `"user" \| "peer" \| "assistant"` | `"peer"` | Controls alignment and contrast tokens. |
| `roundness` | `number` | `22` | Border radius in pixels. |
| `color` | `string` | `Theme token` | Optional custom hex background color. |
| `reactable` | `boolean` | `true` | Enables the morphing emoji reaction picker and chips. |
| `reactionSet` | `"Work" \| "Classic" \| "Hearts"` | `"Work"` | Preset emoji collection shown in the picker. |
| `magnify` | `number` | `50` | Hover magnification strength (`0–100`). |
| `tail` | `boolean` | `true` | Shows the trailing dot on outgoing bubbles. |

## Accessibility

- Uses `role="menu"` / `role="menuitem"` for the reaction picker and `aria-pressed` on each reaction chip.
- Respects `prefers-reduced-motion: reduce`.

## Dependencies

- `lucide-react`
- `clsx`
- `tailwind-merge`
