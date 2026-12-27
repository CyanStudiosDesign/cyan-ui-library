"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import {
  setFeelTempo,
  useFeelTempo,
  type FeelTempo,
} from "@/lib/feel";
import {
  soundEngine,
  useSoundEngine,
  type PlaySoundOptions,
  type SoundType,
} from "@/lib/sound-engine";

export type SoundProviderProps = {
  children: ReactNode;
  /** Controlled master volume (0..1). */
  volume?: number;
  /** Initial master volume when uncontrolled (0..1). */
  defaultVolume?: number;
  /** Controlled mute state. */
  muted?: boolean;
  /** Initial mute state when uncontrolled. */
  defaultMuted?: boolean;
  /** Global motion tempo ("default" | "quick" | "reduced"). */
  tempo?: FeelTempo;
};

type SoundContextValue = {
  volume: number;
  muted: boolean;
  tempo: FeelTempo;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  setTempo: (tempo: FeelTempo) => void;
  toggleMute: () => void;
  play: (sound: SoundType, options?: PlaySoundOptions) => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({
  children,
  volume: controlledVolume,
  defaultVolume,
  muted: controlledMuted,
  defaultMuted,
  tempo: controlledTempo,
}: SoundProviderProps) {
  const engine = useSoundEngine();
  const { tempo, setTempo } = useFeelTempo(controlledTempo);

  useEffect(() => {
    if (defaultVolume !== undefined) {
      soundEngine.setVolume(defaultVolume);
    }
    if (defaultMuted !== undefined) {
      soundEngine.setMuted(defaultMuted);
    }
    // Apply initial defaults once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (controlledVolume !== undefined) {
      soundEngine.setVolume(controlledVolume);
    }
  }, [controlledVolume]);

  useEffect(() => {
    if (controlledMuted !== undefined) {
      soundEngine.setMuted(controlledMuted);
    }
  }, [controlledMuted]);

  useEffect(() => {
    if (controlledTempo !== undefined) {
      setFeelTempo(controlledTempo);
    }
  }, [controlledTempo]);

  return (
    <SoundContext.Provider value={{ ...engine, tempo, setTempo }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound(): SoundContextValue {
  const context = useContext(SoundContext);
  const engine = useSoundEngine();
  const { tempo, setTempo } = useFeelTempo();
  return context ?? { ...engine, tempo, setTempo };
}
