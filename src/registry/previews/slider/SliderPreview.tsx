"use client";

import { Slider } from "@/components/ui/slider";

export function SliderPreview() {
  return (
    <div className="w-full max-w-xl">
      <Slider ariaLabel="Volume" defaultValue={54} showValue />
    </div>
  );
}
