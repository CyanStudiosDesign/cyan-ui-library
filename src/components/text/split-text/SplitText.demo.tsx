"use client";

import { useState, type ComponentProps } from "react";
import { RotateCcw } from "lucide-react";
import { SplitText } from "./SplitText";

type SplitType = NonNullable<ComponentProps<typeof SplitText>["splitType"]>;
type Direction = NonNullable<ComponentProps<typeof SplitText>["direction"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  const splitType = (values.splitType as SplitType) || "chars";
  const direction = (values.direction as Direction) || "up";
  const text = values.text || "Design systems should feel alive";
  const [replay, setReplay] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <SplitText
        key={`${splitType}-${direction}-${text}-${replay}`}
        text={text}
        splitType={splitType}
        direction={direction}
        className="text-center text-3xl font-semibold text-fg"
      />
      <button
        type="button"
        onClick={() => setReplay((n) => n + 1)}
        className="inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-fg transition-colors cursor-pointer focus:outline-none"
      >
        <RotateCcw className="size-3.5" />
        Reset
      </button>
    </div>
  );
}

export function CharsPreview() {
  const [replay, setReplay] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <SplitText
        key={replay}
        text="Design systems should feel alive"
        splitType="chars"
        trigger="in-view"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, staggerChildren: 0.055 }}
        viewport={{ once: true, amount: 0.35 }}
        className="text-center text-3xl font-semibold text-fg"
      />
      <button
        type="button"
        onClick={() => setReplay((n) => n + 1)}
        className="inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-fg transition-colors cursor-pointer focus:outline-none"
      >
        <RotateCcw className="size-3.5" />
        Reset
      </button>
    </div>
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
