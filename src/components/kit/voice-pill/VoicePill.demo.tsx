"use client";

import { VoicePill } from "./VoicePill";

export function Playground({ values }: { values: Record<string, string> }) {
  const from = (values.from || "user") as "user" | "peer";
  const duration = values.duration || "0:15";
  const color = values.color && values.color.startsWith("#") ? values.color : undefined;

  return (
    <div className="flex w-full max-w-sm items-center justify-center p-4">
      <VoicePill from={from} duration={duration} color={color} />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="flex w-full max-w-sm items-center justify-center p-4">
      <VoicePill duration="0:15" from="user" />
    </div>
  );
}
