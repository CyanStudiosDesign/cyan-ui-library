"use client";

import * as React from "react";
import Marquee from "@/components/ui/marquee/Marquee";

export function MarqueeDefaultPreview() {
  return (
    <div className="w-full mx-auto">
      <Marquee speed={1.5} gap={48} className="bg-surface border-y border-border py-6">
        <span className="text-xl font-bold uppercase tracking-wider text-fg">Infinite Scrolling Strip</span>
      </Marquee>
    </div>
  );
}

export function MarqueeAngledPreview() {
  return (
    <div className="py-12 bg-canvas overflow-hidden w-full mx-auto">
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

// --- Add-on Section: Extra Combined Document Previews ---
export function MarqueeVariantsPreview() {
  return (
    <div className="flex flex-col gap-10 w-full overflow-hidden mx-auto">
      {/* Category 1: Flat Horizontal Loop Moving Left */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Standard Flat Ribbon</span>
        <Marquee speed={1.5} gap={48} className="bg-surface border-y border-border py-4">
          <span className="text-lg font-bold uppercase tracking-wider text-fg mx-4">Continuous Scrolling Stream</span>
          <span className="text-lg text-primary">✦</span>
        </Marquee>
      </div>

      {/* Category 2: Slanted Ribbon that Reverses Direction on Page Scroll */}
      <div className="flex flex-col gap-2 py-6">
        <span className="text-xs font-semibold text-fg-muted">Slanted Scroll-Reactive Ribbon</span>
        <Marquee
          reverseOnScroll
          angle={-3}
          speed={2.5}
          pauseOnHover
          gap={60}
          className="bg-primary text-white py-4 font-semibold shadow-md"
        >
          <span className="text-xl uppercase tracking-widest">Interactive Motion Track</span>
          <span className="text-xl">⚡</span>
        </Marquee>
      </div>
    </div>
  );
}

export function MarqueeDirectionsPreview() {
  return (
    <div className="flex flex-col gap-4 w-full mx-auto">
      {/* Category 1: Leftward Streaming Path */}
      <Marquee direction="left" speed={1.2} gap={40} className="bg-surface py-2 border-b border-border">
        <span className="text-sm font-medium text-fg-muted">Streaming Towards Left Side</span>
      </Marquee>

      {/* Category 2: Rightward Streaming Path */}
      <Marquee direction="right" speed={1.2} gap={40} className="bg-surface py-2 border-b border-border">
        <span className="text-sm font-medium text-fg-muted">Streaming Towards Right Side</span>
      </Marquee>
    </div>
  );
}