"use client";

import { useCallback, useSyncExternalStore } from "react";

export type FeelTempo = "default" | "quick" | "reduced";

const TEMPO_MULTIPLIER: Record<FeelTempo, number> = {
  default: 1,
  quick: 0.65,
  reduced: 0,
};

let currentTempo: FeelTempo = "default";
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

export function setFeelTempo(tempo: FeelTempo) {
  if (tempo === currentTempo) return;
  currentTempo = tempo;
  if (typeof document !== "undefined") {
    document.documentElement.style.setProperty(
      "--motion-tempo",
      String(TEMPO_MULTIPLIER[tempo]),
    );
  }
  emit();
}

export function getFeelTempo(): FeelTempo {
  return currentTempo;
}

export function getTempoMultiplier(override?: FeelTempo): number {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return 0;
  }
  return TEMPO_MULTIPLIER[override ?? currentTempo];
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerSnapshot(): FeelTempo {
  return "default";
}

export function useFeelTempo(override?: FeelTempo) {
  const tempo = useSyncExternalStore(
    subscribe,
    getFeelTempo,
    getServerSnapshot,
  );
  const activeTempo = override ?? tempo;

  const setTempo = useCallback((next: FeelTempo) => {
    setFeelTempo(next);
  }, []);

  return {
    tempo: activeTempo,
    multiplier: getTempoMultiplier(activeTempo),
    setTempo,
  };
}
