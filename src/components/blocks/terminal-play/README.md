# TerminalPlay

Replay a scripted terminal session with typed commands, output, spinners, and progress.

## Installation

Copy `src/components/blocks/terminal-play` and use Cyan's Tailwind CSS setup.

## Import

```tsx
import { TerminalPlay } from "@/components/blocks/terminal-play";
```

## Usage

```tsx
<TerminalPlay
  script={[
    { type: "command", text: "npm run build" },
    { type: "output", lines: ["[success]Build complete[/]"] },
  ]}
  loop={false}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `script` | `TerminalStep[]` | `DEFAULT_SCRIPT` | Command, output, spinner, progress, pause, and clear steps. |
| `title` | `string` | `"my-app — zsh"` | Window title and accessible name. |
| `prompt` | `string` | `"❯"` | Prompt character. |
| `directory` | `string` | `"~"` | Starting directory label. |
| `chrome` | `"window" \| "minimal" \| "none"` | `"window"` | Header style. |
| `frame` | `"solid" \| "inset"` | `"inset"` | Frame style. |
| `dots` | `"mono" \| "color"` | `"mono"` | Window dot style. |
| `theme` | `"auto" \| "light" \| "dark"` | `"auto"` | Color scheme. |
| `accentColor` | `string` | `Theme palette` | Accent override. |
| `windowColor` | `string` | `Theme palette` | Background override. |
| `textColor` | `string` | `Theme palette` | Text color override. |
| `fontFamily` | `string` | `Monospace` | Font override. |
| `fontSize` | `number` | `13` | Font size in pixels. |
| `lineHeight` | `number` | `1.7` | Line-height multiplier. |
| `height` | `number \| string` | `360` | Height in pixels or a CSS length. |
| `radius` | `number` | `16` | Corner radius in pixels. |
| `typingSpeed` | `number` | `26` | Typing speed in characters per second. |
| `variance` | `number` | `0.5` | Variation in typing cadence. |
| `lineDelay` | `number` | `70` | Default delay between output lines, in milliseconds. |
| `startDelay` | `number` | `700` | Delay before playback, in milliseconds. |
| `hold` | `number` | `3200` | Delay before looping, in milliseconds. |
| `loop` | `boolean` | `true` | Repeat the script. |
| `autoplay` | `boolean` | `true` | Start playback automatically. |
| `cursor` | `"block" \| "bar" \| "underline"` | `"block"` | Caret shape. |
| `copyable` | `boolean` | `true` | Show command copy controls. |
| `interactive` | `boolean` | `true` | Enable click or Enter to advance. |
| `onComplete` | `() => void` | `—` | Runs after the script completes. |
| `className` | `string` | `—` | Root classes. |
| `style` | `CSSProperties` | `—` | Root inline styles. |

## Accessibility

Use Enter to advance when interactive. For manual playback, pair autoplay={false} with visible controls wired to the replay handle.

## Dependencies

React and Tailwind CSS.

## Examples

A TerminalPlayHandle ref exposes play(), pause(), restart(), and skip(). Commands in the script are displayed as text.
