"use client";

import Marquee from "@/components/ui/marquee";

export function MarqueeDefaultPreview() {
  return (
    <div className="w-full">
      <Marquee
        speed={1.5}
        gap={48}
        className="border-y border-border bg-surface py-6"
      >
        <span className="text-xl font-bold tracking-wider text-fg uppercase">
          Infinite Scrolling Strip
        </span>
      </Marquee>
    </div>
  );
}

export function MarqueeAngledPreview() {
  return (
    <div className="w-full overflow-hidden bg-canvas py-12">
      <Marquee
        reverseOnScroll
        angle={-4}
        speed={2}
        pauseOnHover
        gap={64}
        className="bg-primary py-6 font-semibold text-primary-fg shadow-md"
      >
        <span className="text-2xl tracking-widest uppercase">
          Available For Work
        </span>
        <span className="text-2xl">✦</span>
        <span className="text-2xl tracking-widest uppercase">
          Open to Projects
        </span>
        <span className="text-2xl">✦</span>
      </Marquee>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function MarqueeVariantsPreview() {
  return (
    <div className="flex w-full flex-col gap-10 overflow-hidden">
      {/* Category 1: Flat Horizontal Loop Moving Left */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">
          Standard Flat Ribbon
        </span>
        <Marquee
          speed={1.5}
          gap={48}
          className="border-y border-border bg-surface py-4"
        >
          <span className="text-lg font-bold tracking-wider text-fg uppercase">
            Continuous Scrolling Stream
          </span>
          <span className="text-lg text-primary">✦</span>
        </Marquee>
      </div>

      {/* Category 2: Slanted Ribbon that Reverses Direction on Page Scroll */}
      <div className="flex flex-col gap-2 py-6">
        <span className="text-xs font-semibold text-fg-muted">
          Slanted Scroll-Reactive Ribbon
        </span>
        <Marquee
          reverseOnScroll
          angle={-3}
          speed={2.5}
          pauseOnHover
          gap={60}
          className="bg-primary py-4 font-semibold text-primary-fg shadow-md"
        >
          <span className="text-xl tracking-widest uppercase">
            Interactive Motion Track
          </span>
          <span className="text-xl">⚡</span>
        </Marquee>
      </div>
    </div>
  );
}

export function MarqueeDirectionsPreview() {
  return (
    <div className="flex w-full flex-col gap-4">
      {/* Category 1: Leftward Streaming Path */}
      <Marquee
        direction="left"
        speed={1.2}
        gap={40}
        className="border-b border-border bg-surface py-2"
      >
        <span className="text-sm font-medium text-fg-muted">
          Streaming Towards Left Side
        </span>
      </Marquee>

      {/* Category 2: Rightward Streaming Path */}
      <Marquee
        direction="right"
        speed={1.2}
        gap={40}
        className="border-b border-border bg-surface py-2"
      >
        <span className="text-sm font-medium text-fg-muted">
          Streaming Towards Right Side
        </span>
      </Marquee>
    </div>
  );
}
