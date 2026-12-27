"use client";

import { StoryCards, type StoryCardItem } from "./StoryCards";

const sampleStories: StoryCardItem[] = [
  {
    id: "rose",
    title: "Rose Pink",
    content: <div className="h-full w-full rounded-lg bg-gradient-to-br from-rose-500 to-pink-500" />,
  },
  {
    id: "blue",
    title: "Blue",
    content: <div className="h-full w-full rounded-lg bg-gradient-to-br from-sky-500 to-blue-600" />,
  },
  {
    id: "green",
    title: "Green",
    content: <div className="h-full w-full rounded-lg bg-gradient-to-br from-emerald-400 to-green-600" />,
  },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const autoPlay = values.autoPlay !== "false";
  const duration = Number(values.duration ?? "4000");

  return (
    <StoryCards
      heading="What's New"
      items={sampleStories}
      autoPlay={autoPlay}
      duration={Number.isFinite(duration) ? duration : 4000}
      className="max-w-xs"
    />
  );
}

export function DefaultPreview() {
  return (
    <StoryCards
      heading="What's New"
      items={sampleStories}
      className="max-w-xs"
    />
  );
}
