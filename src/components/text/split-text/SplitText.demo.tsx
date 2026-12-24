"use client";

import type { ComponentProps } from "react";
import { SplitText } from "./SplitText";

type SplitType = NonNullable<ComponentProps<typeof SplitText>["splitType"]>;
type Direction = NonNullable<ComponentProps<typeof SplitText>["direction"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  const splitType = (values.splitType as SplitType) || "chars";
  const direction = (values.direction as Direction) || "up";
  const text = values.text || "Design systems should feel alive";

  return (
    <SplitText
      key={`${splitType}-${direction}-${text}`}
      text={text}
      splitType={splitType}
      direction={direction}
      className="text-center text-3xl font-semibold text-fg"
    />
  );
}

export function CharsPreview() {
  return (
    <SplitText
      text="Design systems should feel alive"
      splitType="chars"
      trigger="in-view"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, staggerChildren: 0.055 }}
      viewport={{ once: true, amount: 0.35 }}
      className="text-center text-3xl font-semibold text-fg"
    />
  );
}

export function WordsPreview() {
  return (
    <SplitText
      text="Animate by full words for calmer editorial motion."
      splitType="words"
      trigger="in-view"
      direction="right"
      delay={0.15}
      transition={{ duration: 0.5, staggerChildren: 0.14 }}
      viewport={{ once: true, amount: 0.4 }}
      className="text-center text-xl text-fg-muted"
    />
  );
}

export function LinesPreview() {
  return (
    <SplitText
      text={"Interface motion\nshould clarify state\nwithout stealing focus"}
      splitType="lines"
      trigger="in-view"
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, staggerChildren: 0.14 }}
      viewport={{ once: true, amount: 0.45 }}
      className="text-center text-2xl font-medium leading-tight text-fg"
    />
  );
}
