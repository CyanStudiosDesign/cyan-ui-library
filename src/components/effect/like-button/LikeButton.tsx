"use client";

import React, { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";
import { useComponentSound, type SoundProfile } from "@/lib/sound-engine";
import styles from "./LikeButton.module.css";

const H = 44;
const RED = "#e5484d";
const CONFETTI = [
  "#f48ea7",
  "#cc8ef5",
  "#8ce8c3",
  "#91d2fa",
  "#f5a524",
  "#e5484d",
  "#9fc7fa",
];

export const EFFECTS = ["Bloom", "Firework"] as const;
export type LikeEffect = (typeof EFFECTS)[number];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const fmt = (n: number) => n.toLocaleString("en-US");

const jit = (k: number, seed: number) => {
  const x = Math.sin(k * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function DigitWheel({
  digit,
  up,
  delayMs,
}: {
  digit: string;
  up: boolean;
  delayMs: number;
}) {
  const prevRef = useRef(digit);
  const [pair, setPair] = useState<{ prev: string | null; cur: string; seq: number }>({
    prev: null,
    cur: digit,
    seq: 0,
  });

  useEffect(() => {
    if (digit === prevRef.current) return;
    const prev = prevRef.current;
    prevRef.current = digit;
    setPair((s) => ({ prev, cur: digit, seq: s.seq + 1 }));
  }, [digit]);

  const delayStyle = { "--delay": `${delayMs}ms` } as React.CSSProperties;

  return (
    <span className={styles.lkWheel}>
      {pair.prev !== null && (
        <span
          key={`out-${pair.seq}`}
          className={cn(
            styles.lkDigit,
            up ? styles.lkDigitOutUp : styles.lkDigitOutDown,
          )}
          style={delayStyle}
          aria-hidden="true"
        >
          {pair.prev}
        </span>
      )}
      <span
        key={`in-${pair.seq}`}
        className={cn(
          styles.lkDigit,
          pair.prev !== null &&
            (up ? styles.lkDigitInUp : styles.lkDigitInDown),
        )}
        style={delayStyle}
      >
        {pair.cur}
      </span>
    </span>
  );
}

function Roll({ value, up }: { value: number; up: boolean }) {
  const chars = fmt(value).split("");
  return (
    <span className={styles.lkCount} aria-hidden="true">
      {chars.map((c, i) => {
        const place = chars.length - 1 - i;
        if (c === ",") {
          return (
            <span key={`c${place}`} className={styles.lkComma}>
              ,
            </span>
          );
        }
        return (
          <DigitWheel
            key={`p${place}`}
            digit={c}
            up={up}
            delayMs={place * 40}
          />
        );
      })}
    </span>
  );
}

function Burst({ fx, fly, ink }: { fx: string; fly: number; ink: boolean }) {
  const c = (k: number) =>
    ink ? "var(--lk-on)" : CONFETTI[k % CONFETTI.length];
  const style = (o: Record<string, string | number>) => o as React.CSSProperties;

  if (fx === "Firework") {
    return (
      <>
        {Array.from({ length: 12 }, (_, k) => {
          const a = -Math.PI / 2 + (k / 11 - 0.5) * Math.PI * 1.25;
          const v = 22 + fly * 22 + jit(k, 7) * 10;
          return (
            <span
              key={k}
              className={styles.lkFw}
              style={style({
                "--x": `${Math.cos(a) * v}px`,
                "--d": `${jit(k, 8) * 60}ms`,
              })}
            >
              <i
                style={style({
                  "--y": `${Math.sin(a) * v}px`,
                  background: c(k),
                })}
              />
            </span>
          );
        })}
      </>
    );
  }

  return (
    <>
      <span className={styles.lkBloom} />
      {Array.from({ length: 7 }, (_, k) => (
        <span
          key={k}
          className={styles.lkSpoke}
          style={style({ "--a": `${k * (360 / 7) - 90}deg` })}
        >
          <i style={style({ "--c": c(k) })} />
          <i style={style({ "--c": c(k + 3) })} />
        </span>
      ))}
    </>
  );
}

export interface LikeProps {
  /** Base count before liking. */
  start?: number;
  /** Alias for `start`. */
  count?: number;
  /** Burst effect style. */
  effect?: LikeEffect | string;
  /** Particle travel distance (0..100). */
  burst?: number;
  /** Heart accent color ("Red" | "Ink" | hex color). */
  color?: "Red" | "Ink" | string;
  /** Pill corner radius in px (0..22). */
  corner?: number;
  /** Controlled liked state. */
  liked?: boolean;
  /** Uncontrolled initial liked state. */
  defaultLiked?: boolean;
  /** Fired when liked state toggles. */
  onLikedChange?: (liked: boolean) => void;
  /** Show the rolling odometer count. */
  showCount?: boolean;
  /** Size preset ("sm" | "md" | "lg"). */
  size?: "sm" | "md" | "lg";
  /** Sound character preset. */
  sound?: SoundProfile;
  /** Volume multiplier (0..1). */
  volume?: number;
  className?: string;
}

export type LikeButtonProps = LikeProps;

export function Like({
  start,
  count: countProp,
  effect = "Bloom",
  burst = 50,
  color = "Red",
  corner = H / 2,
  liked: controlledLiked,
  defaultLiked = false,
  onLikedChange,
  showCount = true,
  size = "md",
  sound = "hush",
  volume = 0.2,
  className,
}: LikeProps = {}) {
  const base = Math.max(0, Math.round(start ?? countProp ?? 1300));
  const [internalLiked, setInternalLiked] = useState(defaultLiked);
  const isControlled = controlledLiked !== undefined;
  const liked = isControlled ? controlledLiked : internalLiked;
  const [beat, setBeat] = useState(0);

  const { select } = useComponentSound({ sound, volume });

  const displayCount = base + (liked ? 1 : 0);
  const fly = clamp(burst, 0, 100) / 100;
  const height = size === "sm" ? 36 : size === "lg" ? 48 : H;
  const r = clamp(corner, 0, height / 2);
  const ink = color === "Ink";
  const accent =
    ink ? "var(--color-fg)" : color === "Red" ? RED : color || RED;
  const fx = (EFFECTS as readonly string[]).includes(effect) ? effect : "Bloom";

  const press = () => {
    const next = !liked;
    if (!isControlled) setInternalLiked(next);
    if (next) setBeat((b) => b + 1);
    select(next);
    onLikedChange?.(next);
  };

  return (
    <div className={cn(styles.lkFrame, className)}>
      <button
        type="button"
        className={styles.lk}
        data-liked={liked || undefined}
        data-color={color}
        data-fx={fx}
        aria-pressed={liked}
        aria-label={`Like. ${fmt(displayCount)} likes`}
        style={
          {
            height,
            "--r": `${r}px`,
            "--lk-on": accent,
          } as React.CSSProperties
        }
        onClick={press}
      >
        <span className={styles.lkHeart}>
          <span
            key={liked ? `on${beat}` : "off"}
            className={styles.lkGlyph}
            data-on={liked || undefined}
          >
            <Heart
              size={size === "sm" ? 16 : 20}
              strokeWidth={2}
              fill={liked ? "currentColor" : "none"}
            />
          </span>
          {liked && fly > 0 && (
            <span
              key={beat}
              className={styles.lkBurst}
              style={{ "--fly": fly } as React.CSSProperties}
              aria-hidden="true"
            >
              <Burst fx={fx} fly={fly} ink={ink} />
            </span>
          )}
        </span>
        {showCount ? <Roll value={displayCount} up={liked} /> : null}
      </button>
    </div>
  );
}

export const LikeButton = Like;
export default Like;
