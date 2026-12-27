"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface FoldTextProps {
  text: string;
  foldAngle?: number;
  duration?: number;
  stagger?: number;
  splitBy?: "chars" | "words";
  trigger?: "hover" | "click" | "mount";
  className?: string;
}

export function FoldText({
  text,
  foldAngle = 78,
  duration = 520,
  stagger = 28,
  splitBy = "chars",
  trigger = "hover",
  className,
}: FoldTextProps) {
  const reduced = useReducedMotion();
  const [folded, setFolded] = useState(trigger === "mount");

  useEffect(() => {
    if (trigger !== "mount") return;
    const frame = requestAnimationFrame(() => setFolded(false));
    return () => cancelAnimationFrame(frame);
  }, [trigger, text]);

  const tokens =
    splitBy === "words"
      ? text.split(" ").map((word, idx, arr) =>
          idx < arr.length - 1 ? `${word}\u00A0` : word,
        )
      : Array.from(text).map((ch) => (ch === " " ? "\u00A0" : ch));

  return (
    <span
      className={cn(
        "inline-flex flex-wrap items-center select-none cursor-pointer [perspective:900px]",
        className,
      )}
      onMouseEnter={() => trigger === "hover" && setFolded(true)}
      onMouseLeave={() => trigger === "hover" && setFolded(false)}
      onClick={() => trigger === "click" && setFolded((prev) => !prev)}
      aria-label={text}
    >
      {tokens.map((token, index) => {
        const angle = reduced ? 0 : folded ? foldAngle : 0;
        return (
          <span
            key={`${token}-${index}`}
            aria-hidden="true"
            className="inline-block origin-bottom [transform-style:preserve-3d] will-change-transform"
            style={{
              transform: `rotateX(${angle}deg)`,
              opacity: reduced ? 1 : folded ? 0.28 : 1,
              transition: reduced
                ? "none"
                : `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${index * stagger}ms, opacity ${Math.round(duration * 0.7)}ms ease ${index * stagger}ms`,
            }}
          >
            {token}
          </span>
        );
      })}
    </span>
  );
}

export default FoldText;
