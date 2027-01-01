"use client";

import {
  CircularCarousel,
  type CircularCarouselAutoplay,
  type CircularCarouselIntro,
  type CircularCarouselPreset,
} from "./CircularCarousel";

export function Playground({ values }: { values: Record<string, string> }) {
  const preset = (values.preset || "cylinder") as CircularCarouselPreset;
  const intro = (values.intro || "rise") as CircularCarouselIntro;
  const aspectRatio = values.aspectRatio ? Number(values.aspectRatio) : 1;
  const cardWidth = values.cardWidth ? Number(values.cardWidth) : 220;
  const gap = values.gap !== undefined ? Number(values.gap) : 25;
  const curve = values.curve !== undefined ? Number(values.curve) : undefined;
  const tilt = values.tilt !== undefined ? Number(values.tilt) : undefined;
  const autoplay = (values.autoplay || "drift") as CircularCarouselAutoplay;
  const speed = values.speed ? Number(values.speed) : 14;
  const interval = values.interval ? Number(values.interval) : 3;
  const direction = (values.direction === "right" ? "right" : "left") as
    | "left"
    | "right";
  const snap = values.snap !== "false";
  const pauseOnHover = values.pauseOnHover !== "false";
  const depthFade =
    values.depthFade !== undefined ? Number(values.depthFade) : 0.55;
  const draggable = values.draggable !== "false";
  const fadeColor = values.fadeColor || "var(--color-canvas)";

  return (
    <div className="h-[460px] w-full overflow-hidden rounded-2xl border border-border bg-canvas md:h-[600px]">
      <CircularCarousel
        preset={preset}
        intro={intro}
        aspectRatio={aspectRatio}
        cardWidth={cardWidth}
        gap={gap}
        curve={curve}
        tilt={tilt}
        autoplay={autoplay}
        speed={speed}
        interval={interval}
        direction={direction}
        snap={snap}
        pauseOnHover={pauseOnHover}
        depthFade={depthFade}
        draggable={draggable}
        fadeColor={fadeColor}
        captions
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="h-[460px] w-full overflow-hidden rounded-2xl border border-border bg-canvas md:h-[600px]">
      <CircularCarousel fadeColor="var(--color-canvas)" captions />
    </div>
  );
}
