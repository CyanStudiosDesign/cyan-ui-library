"use client";

import Marquee from "@/components/ui/marquee/Marquee";

export function MarqueeDefaultPreview() {
  return (
    <div className="w-full">
      <Marquee speed={1.5} gap={48} className="bg-surface border-y border-border py-6">
        <span className="text-xl font-bold uppercase tracking-wider text-fg">Infinite Scrolling Strip</span>
      </Marquee>
    </div>
  );
}

export function MarqueeAngledPreview() {
  return (
    <div className="py-12 bg-canvas overflow-hidden w-full">
      <Marquee
        reverseOnScroll
        angle={-4}
        speed={2}
        pauseOnHover
        gap={64}
        className="bg-primary text-primary-fg py-6 font-semibold shadow-md"
      >
        <span className="text-2xl uppercase tracking-widest">Available For Work</span>
        <span className="text-2xl">✦</span>
        <span className="text-2xl uppercase tracking-widest">Open to Projects</span>
        <span className="text-2xl">✦</span>
      </Marquee>
    </div>
  );
}