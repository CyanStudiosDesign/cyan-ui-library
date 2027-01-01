"use client";

import { Picker } from "./Picker";

export function Playground({ values }: { values: Record<string, string> }) {
  const align = (values.align || "center") as "start" | "center" | "end";

  return (
    <div className="flex min-h-[340px] w-full items-start justify-center pt-10 pb-56">
      <Picker
        defaultOpen
        align={align}
        overlap={Number(values.overlap ?? 10)}
        volume={Number(values.volume ?? 0.6)}
        maxAvatars={Number(values.maxAvatars ?? 4)}
        multiple={values.multiple !== "false"}
        disabled={values.disabled === "true"}
      />
    </div>
  );
}

export function PickerDefaultPreview() {
  return (
    <div className="flex w-full items-center justify-center">
      <Picker defaultOpen={false} align="center" overlap={10} volume={0.6} />
    </div>
  );
}

export function PickerSinglePreview() {
  return (
    <div className="flex min-h-[300px] w-full items-center justify-center">
      <Picker
        align="center"
        multiple={false}
        defaultValue={["priya-raman"]}
        overlap={4}
        volume={0}
      />
    </div>
  );
}
