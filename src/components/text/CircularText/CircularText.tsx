"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import styles from "./CircularText.module.css";

export type CircularTextProps = {
  text: string;
  duration?: number;
  className?: string;
  radius?: number;
};

type CircularTextStyle = CSSProperties & {
  "--circular-text-duration": string;
  "--circular-text-size": string;
  "--circular-text-radius": string;
};

type CircularCharacterStyle = CSSProperties & {
  "--circular-text-angle": string;
  "--circular-text-character-angle": string;
};

export function CircularText({
  text,
  duration = 10,
  className,
  radius = 72,
}: CircularTextProps) {
  if (typeof text !== "string" || text.length === 0) {
    return null;
  }

  const characters = Array.from(text);
  const padding = Math.max(radius * 0.62, 64);
  const size = (radius + padding) * 2;
  const style: CircularTextStyle = {
    "--circular-text-duration": `${Math.max(duration, 0)}s`,
    "--circular-text-size": `${size}px`,
    "--circular-text-radius": `${radius}px`,
  };

  return (
    <span className={cn(styles.root, className)} style={style} aria-label={text}>
      <span
        aria-hidden="true"
        className={styles.visual}
      >
        {characters.map((character, index) => {
          const angle = (360 / characters.length) * index;
          const characterStyle: CircularCharacterStyle = {
            "--circular-text-angle": `${angle}deg`,
            "--circular-text-character-angle": `${angle * -1}deg`,
          };

          return (
            <span
              key={`${character}-${index}`}
              className={styles.spoke}
              style={characterStyle}
            >
              <span className={styles.character}>
                {character === " " ? "\u00A0" : character}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export default CircularText;
