"use client";

import { DepthCarousel, type DepthCarouselItem } from "./DepthCarousel";

const demoSlides: DepthCarouselItem[] = [
  {
    id: "motion",
    badge: "01",
    title: "Fluid Motion",
    subtitle: "Spring physics and velocity-aware surfaces that respond to touch and drag.",
    image: "/images/gallery/photo-01.jpg",
  },
  {
    id: "sound",
    badge: "02",
    title: "Soft Sound",
    subtitle: "Web Audio micro-interactions tuned with unified volume tokens.",
    image: "/images/gallery/photo-02.jpg",
  },
  {
    id: "optics",
    badge: "03",
    title: "Glass Optics",
    subtitle: "Refraction and pointer-tracked highlights layered without layout shift.",
    image: "/images/gallery/photo-03.jpg",
  },
  {
    id: "tokens",
    badge: "04",
    title: "Feel Tokens",
    subtitle: "Consistent timing, bounce, and tactile feedback across every component.",
    image: "/images/gallery/photo-05.jpg",
  },
  {
    id: "cli",
    badge: "05",
    title: "Zero Lock-In",
    subtitle: "Install individual components directly into your codebase via CLI.",
    image: "/images/gallery/photo-07.jpg",
  },
];

export function Playground({ values }: { values: Record<string, string> }) {
  const autoPlay = values.autoPlay === "true";
  const loop = values.loop !== "false";
  const showControls = values.showControls !== "false";
  const showIndicators = values.showIndicators !== "false";

  return (
    <div className="w-full max-w-2xl mx-auto">
      <DepthCarousel
        items={demoSlides}
        autoPlay={autoPlay}
        loop={loop}
        showControls={showControls}
        showIndicators={showIndicators}
      />
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <DepthCarousel items={demoSlides} />
    </div>
  );
}
