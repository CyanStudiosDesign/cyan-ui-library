"use client";

import { useCallback, useSyncExternalStore } from "react";

export type SoundType =
  | "click"
  | "select"
  | "unselect"
  | "toggleOn"
  | "toggleOff"
  | "open"
  | "close"
  | "tick";

export interface PlaySoundOptions {
  /** Component-level volume multiplier in the range 0..1. */
  volume?: number;
  /** Optional pitch multiplier (default 1). */
  pitch?: number;
}

export interface SoundEngineSnapshot {
  volume: number;
  muted: boolean;
}

const DEFAULT_MASTER_VOLUME = 0.6;
const STORAGE_VOLUME_KEY = "cyan-sound-volume";
const STORAGE_MUTED_KEY = "cyan-sound-muted";

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private snapshot: SoundEngineSnapshot = {
    volume: DEFAULT_MASTER_VOLUME,
    muted: false,
  };
  private listeners = new Set<() => void>();
  private hydrated = false;

  private hydrateFromStorage() {
    if (this.hydrated || typeof window === "undefined") return;
    this.hydrated = true;

    try {
      const savedVol = window.localStorage.getItem(STORAGE_VOLUME_KEY);
      const savedMuted = window.localStorage.getItem(STORAGE_MUTED_KEY);
      const nextVolume =
        savedVol !== null ? clamp01(Number(savedVol)) : this.snapshot.volume;
      const nextMuted =
        savedMuted !== null ? savedMuted === "true" : this.snapshot.muted;

      if (
        nextVolume !== this.snapshot.volume ||
        nextMuted !== this.snapshot.muted
      ) {
        this.snapshot = { volume: nextVolume, muted: nextMuted };
      }
    } catch {
      // Ignore storage access errors
    }
  }

  private emit() {
    for (const listener of this.listeners) {
      listener();
    }
  }

  subscribe = (listener: () => void): (() => void) => {
    this.hydrateFromStorage();
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): SoundEngineSnapshot => {
    this.hydrateFromStorage();
    return this.snapshot;
  };

  getServerSnapshot = (): SoundEngineSnapshot => {
    return this.snapshot;
  };

  getVolume(): number {
    this.hydrateFromStorage();
    return this.snapshot.volume;
  }

  setVolume(volume: number) {
    const next = clamp01(volume);
    if (next === this.snapshot.volume) return;
    this.snapshot = { ...this.snapshot, volume: next };
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_VOLUME_KEY, String(next));
      }
    } catch {
      // Ignore storage errors
    }
    this.emit();
  }

  isMuted(): boolean {
    this.hydrateFromStorage();
    return this.snapshot.muted;
  }

  setMuted(muted: boolean) {
    if (muted === this.snapshot.muted) return;
    this.snapshot = { ...this.snapshot, muted };
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_MUTED_KEY, String(muted));
      }
    } catch {
      // Ignore storage errors
    }
    this.emit();
  }

  toggleMute() {
    this.setMuted(!this.isMuted());
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }

    const length = Math.floor(ctx.sampleRate * 0.04);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.35));
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  play(sound: SoundType, options?: PlaySoundOptions) {
    this.hydrateFromStorage();
    if (this.snapshot.muted) return;

    const componentVol =
      options?.volume === undefined ? 1 : clamp01(options.volume);
    const level = clamp01(this.snapshot.volume) * componentVol;
    if (level <= 0.001) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const pitch = options?.pitch ?? 1;
    const now = ctx.currentTime;

    switch (sound) {
      case "click":
        this.playTone(ctx, now, {
          type: "triangle",
          freqStart: 480 * pitch,
          freqEnd: 170 * pitch,
          duration: 0.032,
          gain: 0.14 * level,
        });
        this.playNoise(ctx, now, {
          freq: 2600 * pitch,
          q: 1.8,
          duration: 0.016,
          gain: 0.055 * level,
        });
        break;

      case "tick":
        this.playTone(ctx, now, {
          type: "sine",
          freqStart: 920 * pitch,
          freqEnd: 520 * pitch,
          duration: 0.018,
          gain: 0.075 * level,
        });
        break;

      case "select":
        this.playTone(ctx, now, {
          type: "sine",
          freqStart: 520 * pitch,
          freqEnd: 820 * pitch,
          duration: 0.048,
          gain: 0.12 * level,
        });
        this.playNoise(ctx, now, {
          freq: 3200 * pitch,
          q: 2.2,
          duration: 0.012,
          gain: 0.035 * level,
        });
        break;

      case "unselect":
        this.playTone(ctx, now, {
          type: "sine",
          freqStart: 620 * pitch,
          freqEnd: 340 * pitch,
          duration: 0.044,
          gain: 0.1 * level,
        });
        break;

      case "toggleOn":
        this.playTone(ctx, now, {
          type: "triangle",
          freqStart: 420 * pitch,
          freqEnd: 740 * pitch,
          duration: 0.042,
          gain: 0.12 * level,
        });
        this.playNoise(ctx, now, {
          freq: 2800 * pitch,
          q: 2,
          duration: 0.014,
          gain: 0.04 * level,
        });
        break;

      case "toggleOff":
        this.playTone(ctx, now, {
          type: "triangle",
          freqStart: 560 * pitch,
          freqEnd: 290 * pitch,
          duration: 0.04,
          gain: 0.105 * level,
        });
        break;

      case "open":
        this.playTone(ctx, now, {
          type: "sine",
          freqStart: 360 * pitch,
          freqEnd: 640 * pitch,
          duration: 0.06,
          gain: 0.095 * level,
        });
        this.playNoise(ctx, now, {
          freq: 2200 * pitch,
          q: 1.4,
          duration: 0.024,
          gain: 0.03 * level,
        });
        break;

      case "close":
        this.playTone(ctx, now, {
          type: "sine",
          freqStart: 520 * pitch,
          freqEnd: 260 * pitch,
          duration: 0.052,
          gain: 0.085 * level,
        });
        break;
    }
  }

  private playTone(
    ctx: AudioContext,
    startTime: number,
    config: {
      type: OscillatorType;
      freqStart: number;
      freqEnd: number;
      duration: number;
      gain: number;
    },
  ) {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = config.type;
    osc.frequency.setValueAtTime(Math.max(40, config.freqStart), startTime);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, config.freqEnd),
      startTime + config.duration,
    );

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(config.gain, startTime + 0.004);
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + config.duration,
    );

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + config.duration + 0.005);
    osc.onended = () => {
      osc.disconnect();
      gainNode.disconnect();
    };
  }

  private playNoise(
    ctx: AudioContext,
    startTime: number,
    config: {
      freq: number;
      q: number;
      duration: number;
      gain: number;
    },
  ) {
    const source = ctx.createBufferSource();
    source.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(config.freq, startTime);
    filter.Q.setValueAtTime(config.q, startTime);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(config.gain, startTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + config.duration,
    );

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    source.start(startTime);
    source.stop(startTime + config.duration + 0.005);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      gainNode.disconnect();
    };
  }
}

export const soundEngine = new SoundEngine();

export function playSound(sound: SoundType, options?: PlaySoundOptions) {
  soundEngine.play(sound, options);
}

export function useSoundEngine() {
  const snapshot = useSyncExternalStore(
    soundEngine.subscribe,
    soundEngine.getSnapshot,
    soundEngine.getServerSnapshot,
  );

  const setVolume = useCallback((volume: number) => {
    soundEngine.setVolume(volume);
  }, []);

  const setMuted = useCallback((muted: boolean) => {
    soundEngine.setMuted(muted);
  }, []);

  const toggleMute = useCallback(() => {
    soundEngine.toggleMute();
  }, []);

  const play = useCallback((sound: SoundType, options?: PlaySoundOptions) => {
    soundEngine.play(sound, options);
  }, []);

  return {
    volume: snapshot.volume,
    muted: snapshot.muted,
    setVolume,
    setMuted,
    toggleMute,
    play,
  };
}
