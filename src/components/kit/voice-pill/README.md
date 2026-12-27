# Voice Pill

Playable monochrome voice message pill with animated waveform bars that can be used standalone or embedded cleanly inside a `ChatBubble`.

## Installation

```bash
cyan ui voice-pill
```

## Import

```tsx
import { VoicePill } from "@/components/kit/voice-pill";
```

## Usage

```tsx
<VoicePill duration="2:19" from="user" />
```

## Examples

```tsx
<ChatBubble from="peer">
  <VoicePill duration="1:42" from="peer" embedded />
</ChatBubble>
```

## API

- `duration` (`string`): Formatted duration text. Defaults to `"2:19"`.
- `from` (`"user" | "peer" | "assistant"`): Contrast direction. Defaults to `"user"`.
- `color` (`string`): Optional custom hex background color.
- `embedded` (`boolean`): Strips outer pill padding and background when nested inside `ChatBubble`.

## Accessibility

Play/pause button exposes `aria-label` and respects `prefers-reduced-motion`.

## Dependencies

- `lucide-react`
- `clsx`
- `tailwind-merge`
