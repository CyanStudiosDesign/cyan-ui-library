"use client";

import { SpiralCarousel } from "./SpiralCarousel";

export function Playground({ values }: { values: Record<string, string> }) {
  const aspectRatio = values.aspectRatio ? Number(values.aspectRatio) : 4 / 3;
  const showCounter = values.showCounter !== "false";
  const angleStep = values.angleStep ? Number(values.angleStep) : 43;
  const rotation = values.rotation ? Number(values.rotation) : 180;
  const distortion = values.distortion ? Number(values.distortion) : 3;
  const lean = values.lean ? Number(values.lean) : 0.35;

  return (
    <div className="h-[460px] w-full md:h-[580px]">
      <SpiralCarousel
        aspectRatio={aspectRatio}
        showCounter={showCounter}
        angleStep={angleStep}
        rotation={rotation}
        distortion={distortion}
        lean={lean}
        onSelectItem={(_, item) => console.log("Selected:", item.title)}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="h-[300px] w-full md:h-[580px]">
      <SpiralCarousel />
    </div>
  );
}
