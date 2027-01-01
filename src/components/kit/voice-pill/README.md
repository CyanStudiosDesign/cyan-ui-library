# Voice Pill

An interactive hold-to-record voice note pill (`VoiceNote` / `VoicePill`) with live speech-shaped waveform bars, slide-left-to-cancel gesture, and a playable, scrubbable clip.

## Installation

```bash
cyan ui voice-pill
```

## Import

```tsx
import { VoiceNote } from "@/components/kit/voice-pill";
```

## Usage

```tsx
<VoiceNote bars={28} gain={60} bounce={40} corner={28} />
```

## Examples

### Embedded Playable Clip

Pass `duration` and `embedded` to render a pre-recorded playable clip inside a `ChatBubble`.

```tsx
<VoicePill duration="1:42" from="peer" embedded />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bars` | `number` | `28` | Number of waveform bars (`12–48`). |
| `gain` | `number` | `60` | Bar height gain sensitivity (`0–100`). |
| `bounce` | `number` | `40` | Pill open/close spring overshoot (`0–100`). |
| `corner` | `number` | `28` | Pill corner radius in pixels (`0–28`). |
| `sound` | `"hush" \| "wave" \| "flux" \| "none"` | `"hush"` | Sound profile for record, play, and discard. |
| `volume` | `number` | `0.2` | Volume multiplier (`0–1`). |

## Accessibility

- Supports `Space` / `Enter` hold-to-record and `Escape` to cancel while recording.
- Respects `prefers-reduced-motion: reduce`.

## Dependencies

- `lucide-react`
- `clsx`
- `tailwind-merge`
