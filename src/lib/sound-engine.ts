"use client";

import { useCallback, useSyncExternalStore } from "react";

export type SoundProfile = "hush" | "wave" | "flux" | "none";

export type SoundType =
  | "click"
  | "button"
  | "tick"
  | "slider"
  | "select"
  | "unselect"
  | "toggle"
  | "toggleOn"
  | "toggleOff"
  | "open"
  | "close";

export interface SoundComponentProps {
  /** Sound character preset ("hush" | "wave" | "flux" | "none"). */
  sound?: SoundProfile;
  /** Component-level volume multiplier in the range 0..1. Set to 0 to mute. */
  volume?: number;
}

export interface PlaySoundOptions extends SoundComponentProps {
  /** Optional pitch multiplier (default 1). */
  pitch?: number;
  /** Minimum milliseconds between consecutive plays of the same event. */
  throttleMs?: number;
}

export interface SoundEngineSnapshot {
  volume: number;
  muted: boolean;
  profile: Exclude<SoundProfile, "none">;
}

interface ToneStep {
  type: OscillatorType;
  freqStart: number;
  freqEnd: number;
  duration: number;
  gain: number;
  delay?: number;
}

interface NoiseStep {
  freq: number;
  q: number;
  duration: number;
  gain: number;
  delay?: number;
}

interface SoundRecipe {
  tones: ToneStep[];
  noise?: NoiseStep;
  defaultThrottleMs?: number;
}

type ActiveProfile = Exclude<SoundProfile, "none">;

const DEFAULT_MASTER_VOLUME = 0.2;
const DEFAULT_PROFILE: ActiveProfile = "hush";
const STORAGE_VOLUME_KEY = "cyan-sound-volume";
const STORAGE_MUTED_KEY = "cyan-sound-muted";
const STORAGE_PROFILE_KEY = "cyan-sound-profile";

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function isActiveProfile(value: string | null): value is ActiveProfile {
  return value === "hush" || value === "wave" || value === "flux";
}

/**
 * Synthesis recipes for each sound profile:
 * - `hush`: Soft, muted felt-like thuds and gentle air transients.
 * - `wave`: Smooth, melodic harmonic intervals and fluid sweeps.
 * - `flux`: Crisp, energetic synth detents and snappy transients.
 */
const SOUND_RECIPES: Record<ActiveProfile, Record<SoundType, SoundRecipe>> = {
  hush: {
    click: {
      tones: [{ type: "sine", freqStart: 280, freqEnd: 115, duration: 0.028, gain: 0.11 }],
      noise: { freq: 1400, q: 1.2, duration: 0.012, gain: 0.028 },
    },
    button: {
      tones: [{ type: "sine", freqStart: 280, freqEnd: 115, duration: 0.028, gain: 0.11 }],
      noise: { freq: 1400, q: 1.2, duration: 0.012, gain: 0.028 },
    },
    tick: {
      defaultThrottleMs: 42,
      tones: [{ type: "sine", freqStart: 540, freqEnd: 340, duration: 0.014, gain: 0.05 }],
    },
    slider: {
      defaultThrottleMs: 45,
      tones: [{ type: "sine", freqStart: 460, freqEnd: 310, duration: 0.015, gain: 0.048 }],
      noise: { freq: 1600, q: 1.5, duration: 0.008, gain: 0.015 },
    },
    select: {
      tones: [{ type: "sine", freqStart: 360, freqEnd: 520, duration: 0.038, gain: 0.09 }],
    },
    unselect: {
      tones: [{ type: "sine", freqStart: 460, freqEnd: 290, duration: 0.034, gain: 0.075 }],
    },
    toggle: {
      tones: [{ type: "sine", freqStart: 340, freqEnd: 480, duration: 0.032, gain: 0.09 }],
    },
    toggleOn: {
      tones: [{ type: "sine", freqStart: 320, freqEnd: 510, duration: 0.036, gain: 0.095 }],
      noise: { freq: 1500, q: 1.4, duration: 0.01, gain: 0.02 },
    },
    toggleOff: {
      tones: [{ type: "sine", freqStart: 440, freqEnd: 240, duration: 0.034, gain: 0.08 }],
    },
    open: {
      tones: [{ type: "sine", freqStart: 260, freqEnd: 420, duration: 0.05, gain: 0.075 }],
    },
    close: {
      tones: [{ type: "sine", freqStart: 380, freqEnd: 210, duration: 0.044, gain: 0.07 }],
    },
  },

  wave: {
    click: {
      tones: [
        { type: "triangle", freqStart: 480, freqEnd: 170, duration: 0.032, gain: 0.13 },
        { type: "sine", freqStart: 720, freqEnd: 360, duration: 0.024, gain: 0.045 },
      ],
      noise: { freq: 2600, q: 1.8, duration: 0.016, gain: 0.048 },
    },
    button: {
      tones: [
        { type: "triangle", freqStart: 480, freqEnd: 170, duration: 0.032, gain: 0.13 },
        { type: "sine", freqStart: 720, freqEnd: 360, duration: 0.024, gain: 0.045 },
      ],
      noise: { freq: 2600, q: 1.8, duration: 0.016, gain: 0.048 },
    },
    tick: {
      defaultThrottleMs: 38,
      tones: [{ type: "sine", freqStart: 880, freqEnd: 560, duration: 0.018, gain: 0.068 }],
    },
    slider: {
      defaultThrottleMs: 42,
      tones: [
        { type: "sine", freqStart: 660, freqEnd: 740, duration: 0.022, gain: 0.06 },
      ],
    },
    select: {
      tones: [
        { type: "sine", freqStart: 520, freqEnd: 820, duration: 0.048, gain: 0.11 },
        { type: "sine", freqStart: 780, freqEnd: 1040, duration: 0.042, gain: 0.04, delay: 0.012 },
      ],
      noise: { freq: 3200, q: 2.2, duration: 0.012, gain: 0.03 },
    },
    unselect: {
      tones: [{ type: "sine", freqStart: 620, freqEnd: 340, duration: 0.044, gain: 0.095 }],
    },
    toggle: {
      tones: [{ type: "triangle", freqStart: 420, freqEnd: 680, duration: 0.04, gain: 0.11 }],
    },
    toggleOn: {
      tones: [
        { type: "triangle", freqStart: 420, freqEnd: 740, duration: 0.042, gain: 0.115 },
        { type: "sine", freqStart: 630, freqEnd: 940, duration: 0.038, gain: 0.045, delay: 0.01 },
      ],
      noise: { freq: 2800, q: 2, duration: 0.014, gain: 0.035 },
    },
    toggleOff: {
      tones: [{ type: "triangle", freqStart: 560, freqEnd: 290, duration: 0.04, gain: 0.1 }],
    },
    open: {
      tones: [
        { type: "sine", freqStart: 360, freqEnd: 640, duration: 0.06, gain: 0.09 },
        { type: "sine", freqStart: 540, freqEnd: 840, duration: 0.05, gain: 0.035, delay: 0.014 },
      ],
      noise: { freq: 2200, q: 1.4, duration: 0.024, gain: 0.028 },
    },
    close: {
      tones: [{ type: "sine", freqStart: 520, freqEnd: 260, duration: 0.052, gain: 0.085 }],
    },
  },

  flux: {
    click: {
      tones: [
        { type: "square", freqStart: 620, freqEnd: 190, duration: 0.022, gain: 0.075 },
        { type: "sine", freqStart: 1240, freqEnd: 420, duration: 0.018, gain: 0.07 },
      ],
      noise: { freq: 4200, q: 2.6, duration: 0.012, gain: 0.055 },
    },
    button: {
      tones: [
        { type: "square", freqStart: 620, freqEnd: 190, duration: 0.022, gain: 0.075 },
        { type: "sine", freqStart: 1240, freqEnd: 420, duration: 0.018, gain: 0.07 },
      ],
      noise: { freq: 4200, q: 2.6, duration: 0.012, gain: 0.055 },
    },
    tick: {
      defaultThrottleMs: 32,
      tones: [{ type: "triangle", freqStart: 1280, freqEnd: 680, duration: 0.012, gain: 0.065 }],
    },
    slider: {
      defaultThrottleMs: 36,
      tones: [{ type: "triangle", freqStart: 1050, freqEnd: 780, duration: 0.014, gain: 0.06 }],
      noise: { freq: 3800, q: 2.8, duration: 0.007, gain: 0.022 },
    },
    select: {
      tones: [
        { type: "triangle", freqStart: 680, freqEnd: 1180, duration: 0.036, gain: 0.1 },
        { type: "sine", freqStart: 1360, freqEnd: 1620, duration: 0.028, gain: 0.045, delay: 0.01 },
      ],
      noise: { freq: 4600, q: 2.5, duration: 0.01, gain: 0.035 },
    },
    unselect: {
      tones: [{ type: "triangle", freqStart: 820, freqEnd: 410, duration: 0.032, gain: 0.09 }],
    },
    toggle: {
      tones: [{ type: "sawtooth", freqStart: 520, freqEnd: 980, duration: 0.028, gain: 0.065 }],
    },
    toggleOn: {
      tones: [
        { type: "triangle", freqStart: 520, freqEnd: 1040, duration: 0.034, gain: 0.11 },
        { type: "sine", freqStart: 1040, freqEnd: 1380, duration: 0.026, gain: 0.05, delay: 0.008 },
      ],
      noise: { freq: 4400, q: 2.4, duration: 0.01, gain: 0.04 },
    },
    toggleOff: {
      tones: [{ type: "triangle", freqStart: 780, freqEnd: 340, duration: 0.032, gain: 0.095 }],
    },
    open: {
      tones: [
        { type: "triangle", freqStart: 440, freqEnd: 960, duration: 0.046, gain: 0.085 },
      ],
      noise: { freq: 3600, q: 2.0, duration: 0.016, gain: 0.032 },
    },
    close: {
      tones: [{ type: "triangle", freqStart: 720, freqEnd: 280, duration: 0.04, gain: 0.08 }],
    },
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterOutput: AudioNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private lastPlayedAt = new Map<string, number>();
  private snapshot: SoundEngineSnapshot = {
    volume: DEFAULT_MASTER_VOLUME,
    muted: false,
    profile: DEFAULT_PROFILE,
  };
  private listeners = new Set<() => void>();
  private hydrated = false;

  private hydrateFromStorage() {
    if (this.hydrated || typeof window === "undefined") return;
    this.hydrated = true;

    try {
      const savedVol = window.localStorage.getItem(STORAGE_VOLUME_KEY);
      const savedMuted = window.localStorage.getItem(STORAGE_MUTED_KEY);
      const savedProfile = window.localStorage.getItem(STORAGE_PROFILE_KEY);

      const nextVolume =
        savedVol !== null ? clamp01(Number(savedVol)) : this.snapshot.volume;
      const nextMuted =
        savedMuted !== null ? savedMuted === "true" : this.snapshot.muted;
      const nextProfile = isActiveProfile(savedProfile)
        ? savedProfile
        : this.snapshot.profile;

      if (
        nextVolume !== this.snapshot.volume ||
        nextMuted !== this.snapshot.muted ||
        nextProfile !== this.snapshot.profile
      ) {
        this.snapshot = {
          volume: nextVolume,
          muted: nextMuted,
          profile: nextProfile,
        };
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

  getProfile(): ActiveProfile {
    this.hydrateFromStorage();
    return this.snapshot.profile;
  }

  setProfile(profile: ActiveProfile) {
    if (profile === this.snapshot.profile) return;
    this.snapshot = { ...this.snapshot, profile };
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STORAGE_PROFILE_KEY, profile);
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

  private ensureContext(): { ctx: AudioContext; output: AudioNode } | null {
    if (typeof window === "undefined") return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        const ctx = new AudioCtx();
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-16, ctx.currentTime);
        compressor.knee.setValueAtTime(18, ctx.currentTime);
        compressor.ratio.setValueAtTime(6, ctx.currentTime);
        compressor.attack.setValueAtTime(0.002, ctx.currentTime);
        compressor.release.setValueAtTime(0.08, ctx.currentTime);
        compressor.connect(ctx.destination);
        this.ctx = ctx;
        this.masterOutput = compressor;
      } catch {
        return null;
      }
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    return {
      ctx: this.ctx,
      output: this.masterOutput ?? this.ctx.destination,
    };
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }

    const length = Math.floor(ctx.sampleRate * 0.045);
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

    const requestedProfile = options?.sound;
    if (requestedProfile === "none") return;

    const componentVol =
      options?.volume === undefined ? 1 : clamp01(options.volume);
    const level = clamp01(this.snapshot.volume) * componentVol;
    if (level <= 0.001) return;

    const profile: ActiveProfile = requestedProfile ?? this.snapshot.profile;
    const recipe = SOUND_RECIPES[profile][sound];
    if (!recipe) return;

    const throttleMs = options?.throttleMs ?? recipe.defaultThrottleMs ?? 0;
    if (throttleMs > 0 && typeof performance !== "undefined") {
      const key = `${profile}:${sound}`;
      const nowMs = performance.now();
      const prevMs = this.lastPlayedAt.get(key) ?? -Infinity;
      if (nowMs - prevMs < throttleMs) return;
      this.lastPlayedAt.set(key, nowMs);
    }

    const audio = this.ensureContext();
    if (!audio) return;

    const { ctx, output } = audio;
    const pitch = clamp01((options?.pitch ?? 1) / 3) * 3 || 1;
    const now = ctx.currentTime;

    for (const tone of recipe.tones) {
      this.playTone(ctx, output, now + (tone.delay ?? 0), {
        type: tone.type,
        freqStart: tone.freqStart * pitch,
        freqEnd: tone.freqEnd * pitch,
        duration: tone.duration,
        gain: tone.gain * level,
      });
    }

    if (recipe.noise) {
      this.playNoise(ctx, output, now + (recipe.noise.delay ?? 0), {
        freq: recipe.noise.freq * pitch,
        q: recipe.noise.q,
        duration: recipe.noise.duration,
        gain: recipe.noise.gain * level,
      });
    }
  }

  private playTone(
    ctx: AudioContext,
    output: AudioNode,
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
    gainNode.gain.linearRampToValueAtTime(
      Math.max(0.0001, config.gain),
      startTime + 0.004,
    );
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + config.duration,
    );

    osc.connect(gainNode);
    gainNode.connect(output);

    osc.start(startTime);
    osc.stop(startTime + config.duration + 0.005);
    osc.onended = () => {
      osc.disconnect();
      gainNode.disconnect();
    };
  }

  private playNoise(
    ctx: AudioContext,
    output: AudioNode,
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
    filter.frequency.setValueAtTime(Math.max(80, config.freq), startTime);
    filter.Q.setValueAtTime(config.q, startTime);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(Math.max(0.0001, config.gain), startTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + config.duration,
    );

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(output);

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

/** Play a sound event directly with optional profile (`sound`), `volume`, and `pitch`. */
export function playSound(sound: SoundType, options?: PlaySoundOptions) {
  soundEngine.play(sound, options);
}

/**
 * Reusable non-hook helper for components that accept `sound` and `volume` props.
 */
export function playComponentSound(
  event: SoundType,
  componentProps?: SoundComponentProps,
  overrides?: Omit<PlaySoundOptions, "sound" | "volume">,
) {
  soundEngine.play(event, {
    sound: componentProps?.sound,
    volume: componentProps?.volume,
    ...overrides,
  });
}

/**
 * Reusable React hook for interactive components (`Button`, `Switch`, `Slider`, etc.).
 * Returns clean, memoized handlers bound to the component's `sound` and `volume` props.
 */
export function useComponentSound({ sound, volume }: SoundComponentProps = {}) {
  const play = useCallback(
    (event: SoundType, overrides?: Omit<PlaySoundOptions, "sound" | "volume">) => {
      soundEngine.play(event, { sound, volume, ...overrides });
    },
    [sound, volume],
  );

  const press = useCallback(
    (overrides?: Omit<PlaySoundOptions, "sound" | "volume">) => {
      soundEngine.play("button", { sound, volume, ...overrides });
    },
    [sound, volume],
  );

  const toggle = useCallback(
    (next: boolean, overrides?: Omit<PlaySoundOptions, "sound" | "volume">) => {
      soundEngine.play(next ? "toggleOn" : "toggleOff", {
        sound,
        volume,
        ...overrides,
      });
    },
    [sound, volume],
  );

  const slide = useCallback(
    (progress?: number, overrides?: Omit<PlaySoundOptions, "sound" | "volume">) => {
      const pitch =
        progress === undefined ? 1 : 0.85 + clamp01(progress) * 0.35;
      soundEngine.play("slider", {
        sound,
        volume,
        pitch,
        ...overrides,
      });
    },
    [sound, volume],
  );

  const select = useCallback(
    (selected = true, overrides?: Omit<PlaySoundOptions, "sound" | "volume">) => {
      soundEngine.play(selected ? "select" : "unselect", {
        sound,
        volume,
        ...overrides,
      });
    },
    [sound, volume],
  );

  return { play, press, toggle, slide, select };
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

  const setProfile = useCallback((profile: ActiveProfile) => {
    soundEngine.setProfile(profile);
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
    profile: snapshot.profile,
    setVolume,
    setProfile,
    setMuted,
    toggleMute,
    play,
  };
}
