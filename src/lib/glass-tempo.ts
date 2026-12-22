import { useSyncExternalStore } from "react";

export type GlassTempo = "default" | "quick";

let pageTempo: GlassTempo = "default";
const tempoListeners = new Set<() => void>();

/** Set the tempo of every GlassButton that doesn't set its own `tempo`. */
export function setGlassTempo(tempo: GlassTempo) {
  if (tempo === pageTempo) return;
  pageTempo = tempo;
  tempoListeners.forEach((l) => l());
}

const subscribeTempo = (cb: () => void) => {
  tempoListeners.add(cb);
  return () => void tempoListeners.delete(cb);
};
const getTempo = () => pageTempo;
const getServerTempo = (): GlassTempo => "default";

const TEMPO_MS: Record<GlassTempo, number> = { default: 400, quick: 250 };

export function useGlassTempo(tempo?: GlassTempo) {
  const inherited = useSyncExternalStore(subscribeTempo, getTempo, getServerTempo);
  return TEMPO_MS[tempo ?? inherited];
}
