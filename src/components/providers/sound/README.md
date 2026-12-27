# Sound Provider

Unified Web Audio volume and tactile sound engine context for Cyan UI components.

## Installation

This module is installed automatically with its consuming component or can be copied from the source directory.

## Import

Named exports are the canonical public API.

```tsx
import { SoundProvider, useSound } from "@/components/providers/sound";
```

## Usage

```tsx
import { SoundProvider } from "@/components/providers/sound";

export function App({ children }: { children: React.ReactNode }) {
  return <SoundProvider defaultVolume={0.6}>{children}</SoundProvider>;
}
```

## API

`SoundProviderProps` supports `volume`, `defaultVolume`, `muted`, and `defaultMuted`. Use `useSound()` to read or update the global `volume` and `muted` state or trigger `play(sound, options)`.

## Accessibility

Audio feedback is strictly supplementary and never required to understand state or complete any interaction.

## Dependencies

- Peer requirements: `react`
- Utilities: `src/lib/sound-engine.ts`
- Source files: `SoundProvider.tsx`, `index.ts`

## Examples

- See the usage example above and the source exports in `index.ts`.
