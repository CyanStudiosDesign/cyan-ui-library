"use client";

import { CountDown } from "./CountDown";

export function Playground({ values }: { values: Record<string, string> }) {
  const seconds = values.seconds ? Number(values.seconds) : 3665;
  const showDays = values.showDays === "true";
  const autoStart = values.autoStart !== "false";

  return <CountDown seconds={seconds} showDays={showDays} autoStart={autoStart} />;
}

export function DefaultPreview() {
  return <CountDown seconds={3665} />;
}
