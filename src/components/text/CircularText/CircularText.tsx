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
};

export function CircularText({
  text,
  duration = 10,
  className,
  radius = 86,
}: CircularTextProps) {
  if (typeof text !== "string" || text.length === 0) {
    return null;
  }

  const characters = Array.from(text);
  const padding = Math.max(radius * 0.32, 28);
  const size = (radius + padding) * 2;
  const center = size / 2;
  const style: CircularTextStyle = {
    "--circular-text-duration": `${Math.max(duration, 0)}s`,
    "--circular-text-size": `${size}px`,
  };

  return (
    <span className={cn(styles.root, className)} style={style} aria-label={text}>
      <svg
        aria-hidden="true"
        className={styles.svg}
        viewBox={`0 0 ${size} ${size}`}
      >
        {characters.map((character, index) => (
          <text
            key={`${character}-${index}`}
            className={styles.character}
            dominantBaseline="middle"
            textAnchor="middle"
            {...getCharacterPosition(index, characters.length, center, radius)}
          >
            {character === " " ? "\u00A0" : character}
          </text>
        ))}
      </svg>
    </span>
  );
}

function getCharacterPosition(
  index: number,
  total: number,
  center: number,
  radius: number
) {
  const angle = (360 / Math.max(total, 1)) * index;
  const radians = (angle * Math.PI) / 180;
  const x = center + Math.sin(radians) * radius;
  const y = center - Math.cos(radians) * radius;

  return {
    x,
    y,
    transform: `rotate(${angle} ${x} ${y})`,
  };
}

export default CircularText;
