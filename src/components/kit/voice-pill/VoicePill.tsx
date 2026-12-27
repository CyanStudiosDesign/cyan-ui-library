"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

const WAVEFORM_BARS = [
  32, 58, 40, 82, 52, 36, 92, 68, 48, 28, 62, 78, 44, 72, 95, 60, 38, 70, 50, 86, 44, 66, 36, 74,
  54, 82, 42,
];

export interface VoicePillProps {
  duration?: string;
  from?: "user" | "peer" | "assistant";
  /** Custom hex background color. */
  color?: string;
  /** Removes outer pill background/padding when nested directly inside a ChatBubble. */
  embedded?: boolean;
  className?: string;
}

function parseDurationSeconds(value: string): number {
  const parts = value.split(":").map((p) => Number(p.trim()));
  if (parts.length === 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
    return Math.max(1, parts[0] * 60 + parts[1]);
  }
  const single = Number(value);
  return Number.isFinite(single) && single > 0 ? single : 15;
}

function formatSeconds(total: number): string {
  const clamped = Math.max(0, Math.ceil(total));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VoicePill({
  duration = "2:19",
  from = "user",
  color,
  embedded = false,
  className,
}: VoicePillProps) {
  const totalSeconds = parseDurationSeconds(duration);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startMsRef = useRef(0);
  const scrubbingRef = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isOutgoing = from === "user";

  useEffect(() => {
    setElapsed(0);
    setPlaying(false);
  }, [duration]);

  useEffect(() => {
    if (!playing) return;
    startMsRef.current = performance.now() - elapsed * 1000;
    let rafId = 0;

    const tick = (now: number) => {
      const nextElapsed = (now - startMsRef.current) / 1000;
      if (nextElapsed >= totalSeconds) {
        setPlaying(false);
        setElapsed(0);
        return;
      }
      setElapsed(nextElapsed);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing, totalSeconds]);

  function seekToClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const nextElapsed = ratio * totalSeconds;
    startMsRef.current = performance.now() - nextElapsed * 1000;
    setElapsed(nextElapsed);
  }

  const progress = Math.min(100, (elapsed / totalSeconds) * 100);
  const displayTime = playing || elapsed > 0 ? formatSeconds(totalSeconds - elapsed) : duration;

  return (
    <div
      style={color && !embedded ? { backgroundColor: color, color: "#ffffff" } : undefined}
      className={cn(
        "relative inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-full",
        !embedded && "px-3 py-2",
        !embedded &&
          !reduced &&
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1.28,0.36,1)] hover:scale-[1.015]",
        !embedded &&
          !color &&
          (isOutgoing ? "bg-fg text-canvas" : "border border-border bg-canvas text-fg"),
        className,
      )}
    >
      <button
        type="button"
        aria-label={playing ? "Pause voice message" : "Play voice message"}
        onClick={() => {
          playSound("click");
          setPlaying((v) => !v);
        }}
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full cursor-pointer",
          !reduced && "transition-transform duration-200 active:scale-90",
          color && !embedded
            ? "bg-white text-neutral-950"
            : isOutgoing && !embedded
            ? "bg-canvas text-fg"
            : "bg-fg text-canvas",
        )}
      >
        {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
      </button>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Seek audio position"
        aria-valuemin={0}
        aria-valuemax={Math.round(totalSeconds)}
        aria-valuenow={Math.round(elapsed)}
        onPointerDown={(e) => {
          e.stopPropagation();
          scrubbingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          playSound("tick", { volume: 0.2 });
          seekToClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!scrubbingRef.current) return;
          seekToClientX(e.clientX);
        }}
        onPointerUp={() => {
          scrubbingRef.current = false;
        }}
        onPointerCancel={() => {
          scrubbingRef.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          const step = e.key === "ArrowRight" ? 2 : -2;
          const next = Math.max(0, Math.min(totalSeconds, elapsed + step));
          startMsRef.current = performance.now() - next * 1000;
          setElapsed(next);
        }}
        className="flex h-6 min-w-[96px] flex-1 cursor-pointer touch-none items-center gap-[2px] overflow-hidden"
      >
        {WAVEFORM_BARS.map((h, i) => {
          const pct = (i / WAVEFORM_BARS.length) * 100;
          const active = (playing || elapsed > 0) && pct <= progress;
          return (
            <span
              key={i}
              className={cn(
                "w-[2px] shrink-0 rounded-full transition-all duration-200",
                color && !embedded
                  ? active
                    ? "bg-white"
                    : "bg-white/45"
                  : isOutgoing && !embedded
                  ? active
                    ? "bg-canvas"
                    : "bg-canvas/40"
                  : active
                  ? "bg-fg"
                  : "bg-fg/25",
              )}
              style={{
                height: `${playing && active && !reduced ? Math.min(100, h + 16) : h}%`,
              }}
            />
          );
        })}
      </div>

      <span className="shrink-0 pr-1 font-mono text-[11px] tabular-nums opacity-90">
        {displayTime}
      </span>
    </div>
  );
}

export default VoicePill;
