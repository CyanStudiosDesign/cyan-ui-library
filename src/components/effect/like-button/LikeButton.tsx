"use client";

import React, { useState } from "react";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export interface LikeButtonProps {
  liked?: boolean;
  defaultLiked?: boolean;
  onLikedChange?: (liked: boolean) => void;
  count?: number;
  showCount?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  "aria-label"?: string;
}

const BURST_PARTICLES = [
  { angle: 0, dist: 20, color: "#fb7185", size: 4 },
  { angle: 36, dist: 24, color: "#f43f5e", size: 3 },
  { angle: 72, dist: 21, color: "#fbbf24", size: 4 },
  { angle: 108, dist: 25, color: "#ec4899", size: 3.5 },
  { angle: 144, dist: 20, color: "#f43f5e", size: 4 },
  { angle: 180, dist: 24, color: "#a855f7", size: 3 },
  { angle: 216, dist: 21, color: "#fb7185", size: 4 },
  { angle: 252, dist: 25, color: "#fbbf24", size: 3.5 },
  { angle: 288, dist: 20, color: "#ec4899", size: 3 },
  { angle: 324, dist: 24, color: "#f43f5e", size: 4 },
];

const SIZE_CLASSES = {
  sm: { btn: "h-8 min-w-8 px-2 text-xs gap-1.5", icon: "size-3.5" },
  md: { btn: "h-9 min-w-9 px-2.5 text-xs gap-1.5", icon: "size-4" },
  lg: { btn: "h-11 min-w-11 px-3.5 text-sm gap-2", icon: "size-5" },
};

export function LikeButton({
  liked: controlledLiked,
  defaultLiked = false,
  onLikedChange,
  count,
  showCount = false,
  size = "md",
  className,
  "aria-label": ariaLabel,
}: LikeButtonProps) {
  const reduced = useReducedMotion();
  const isControlled = controlledLiked !== undefined;
  const [internalLiked, setInternalLiked] = useState(defaultLiked);
  const [burstKey, setBurstKey] = useState(0);
  const liked = isControlled ? controlledLiked : internalLiked;

  const handleToggle = () => {
    const next = !liked;
    if (!isControlled) setInternalLiked(next);
    if (next) {
      setBurstKey((k) => k + 1);
      playSound("select", { volume: 0.35 });
    } else {
      playSound("tick", { volume: 0.25 });
    }
    onLikedChange?.(next);
  };

  const sz = SIZE_CLASSES[size];
  const displayCount =
    count !== undefined ? count + (liked && !defaultLiked ? 1 : !liked && defaultLiked ? -1 : 0) : undefined;

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={liked}
      aria-label={ariaLabel ?? (liked ? "Unlike" : "Like")}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors duration-200 hover:bg-subtle hover:text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer select-none",
        liked && "border-rose-500/35 bg-rose-500/10 text-rose-500 hover:bg-rose-500/15 hover:text-rose-500",
        sz.btn,
        className,
      )}
    >
      <style>{`
        @keyframes cb-heart-pop {
          0% { transform: scale(0.72); }
          45% { transform: scale(1.28); }
          75% { transform: scale(0.94); }
          100% { transform: scale(1); }
        }
        @keyframes cb-ring-expand {
          0% { transform: scale(0.35); opacity: 0.85; border-width: 2.5px; }
          100% { transform: scale(1.85); opacity: 0; border-width: 0.5px; }
        }
        @keyframes cb-particle-fly {
          0% { transform: translate(-50%, -50%) scale(0.6); opacity: 1; }
          65% { opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0); opacity: 0; }
        }
      `}</style>

      <span className="relative inline-flex items-center justify-center">
        {burstKey > 0 && liked && !reduced && (
          <span
            key={burstKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <span
              className="absolute inset-[-4px] rounded-full border-rose-500"
              style={{
                animation: "cb-ring-expand 460ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
              }}
            />
            {BURST_PARTICLES.map((p, i) => {
              const rad = (p.angle * Math.PI) / 180;
              const tx = `${Math.cos(rad) * p.dist}px`;
              const ty = `${Math.sin(rad) * p.dist}px`;
              return (
                <span
                  key={i}
                  className="absolute left-1/2 top-1/2 rounded-full"
                  style={
                    {
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                      "--tx": tx,
                      "--ty": ty,
                      animation: `cb-particle-fly 520ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 12}ms forwards`,
                    } as React.CSSProperties
                  }
                />
              );
            })}
          </span>
        )}

        <svg
          viewBox="0 0 24 24"
          className={cn(
            sz.icon,
            "transition-transform duration-200",
            liked ? "text-rose-500" : "text-current",
          )}
          style={
            burstKey > 0 && liked && !reduced
              ? { animation: "cb-heart-pop 420ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards" }
              : undefined
          }
          fill={liked ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </span>

      {showCount && displayCount !== undefined && (
        <span className="font-medium tabular-nums">{displayCount}</span>
      )}
    </button>
  );
}

export default LikeButton;
