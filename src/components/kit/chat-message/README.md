# Message & Reactions

General-purpose tactile wavy chat message and voice bubble component with animated hold-to-react picker, expanding circular-to-pill reactions, numeric roundness, and hex color support.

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
  ChatVoiceBubble,
} from "@/components/kit/chat-message";
```

## Usage

```tsx
<ChatThread>
  <ChatMessage from="peer">
    <ChatMessageAvatar name="Alex" />
    <ChatBubble from="peer" roundness={22} initialReactions={["❤️"]}>
      <ChatMessageText>Please provide more details about your request</ChatMessageText>
    </ChatBubble>
  </ChatMessage>
</ChatThread>
```

## Examples

```tsx
<ChatMessage from="user">
  <ChatVoiceBubble duration="2:19" from="user" />
</ChatMessage>
```

## API

- `ChatThread`: Vertical message stack.
- `ChatMessage` (`from: "user" | "peer" | "assistant"`): Aligns incoming and outgoing messages.
- `ChatBubble` (`from`, `roundness`, `color`, `initialReactions`, `holdToReact`, `tail`): Theme-sensitive message bubble with animated press-and-hold reaction picker.
- `ChatVoiceBubble` (`duration`, `from`, `color`): Playable waveform audio bubble.

## Accessibility

All reaction pills and voice play/pause buttons are native `<button>` elements with `aria-label` and `prefers-reduced-motion` support.

## Dependencies

- `lucide-react`
- `clsx`
- `tailwind-merge`
