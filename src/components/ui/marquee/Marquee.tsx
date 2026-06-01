"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export interface MarqueeProps {
  /** Content to scroll. Repeated automatically to fill the track width. */
  children: ReactNode;
  /** Base scroll direction. Default 'left'. */
  direction?: "left" | "right";
  /** Pixels moved per animation frame. Higher = faster. Default 1. */
  speed?: number;
  /** Flip the direction based on the page's scroll direction. Default false. */
  reverseOnScroll?: boolean;
  /** Pause the animation while the marquee is hovered. Default false. */
  pauseOnHover?: boolean;
  /** Rotate the whole band, in degrees (e.g. -4 for a slanted marquee). Default 0. */
  angle?: number;
  /** Space between repeated copies of the content, in pixels. Default 0. */
  gap?: number;
  /** Minimum number of copies to render (a floor; more are added if needed). Default 2. */
  minCopies?: number;
  /** Respect the user's OS "reduce motion" setting (renders static if on). Default true. */
  respectReducedMotion?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function Marquee({
  children,
  direction = "left",
  speed = 1,
  reverseOnScroll = false,
  pauseOnHover = false,
  angle = 0,
  gap = 0,
  minCopies = 2,
  respectReducedMotion = true,
  className,
  style,
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLDivElement>(null);

  const [copies, setCopies] = useState(minCopies);
  const [ready, setReady] = useState(false);

  // Animation state lives in refs so the loop never causes re-renders.
  const offset = useRef(0);
  const setWidth = useRef(0); // width of one "set" of copies = the loop distance
  const scrollSign = useRef(1); // +1 scrolling down / idle, -1 scrolling up
  const paused = useRef(false);

  const baseSign = direction === "left" ? -1 : 1;

  // 1. Measure: figure out how many copies are needed to fill the container,
  //    and the width of a single set (so we know when to loop seamlessly).
  const measure = useCallback(() => {
    const container = containerRef.current;
    const unit = unitRef.current;
    if (!container || !unit) return;

    const containerWidth = container.clientWidth;
    const unitWidth = unit.offsetWidth;
    if (unitWidth === 0) return;

    const needed = Math.max(
      minCopies,
      Math.ceil(containerWidth / unitWidth) + 1,
    );
    setCopies(needed);
    setWidth.current = needed * (unitWidth + gap);
    setReady(true);
  }, [gap, minCopies]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, children]);

  // Keep the loop distance in sync if copies or gap change.
  useEffect(() => {
    const unit = unitRef.current;
    if (!unit) return;
    setWidth.current = copies * (unit.offsetWidth + gap);
  }, [copies, gap]);

  // 2. Watch the page scroll direction (only when asked).
  useEffect(() => {
    if (!reverseOnScroll) {
      scrollSign.current = 1;
      return;
    }
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > last) scrollSign.current = 1;
      else if (y < last) scrollSign.current = -1;
      last = y <= 0 ? 0 : y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reverseOnScroll]);

  // 3. The animation loop.
  useEffect(() => {
    if (
      respectReducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return; // leave it static, accessibility-friendly
    }

    let raf = 0;
    const tick = () => {
      if (!paused.current && setWidth.current > 0 && trackRef.current) {
        offset.current += baseSign * scrollSign.current * speed;

        // Wrap to keep offset in (-setWidth, 0]. Because the track holds two
        // identical sets back-to-back, resetting by one set width is seamless.
        if (offset.current <= -setWidth.current)
          offset.current += setWidth.current;
        else if (offset.current > 0) offset.current -= setWidth.current;

        trackRef.current.style.transform = `translate3d(${offset.current}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [baseSign, speed, respectReducedMotion]);

  const angled = angle !== 0;

  return (
    <div
      className={className}
      style={{
        transform: angled ? `rotate(${angle}deg)` : undefined,
        ...style,
      }}
    >
      <div
        ref={containerRef}
        style={{
          overflow: "hidden",
          // Widen a touch when rotated so the corners don't reveal gaps.
          width: angled ? "108%" : "100%",
          marginLeft: angled ? "-4%" : undefined,
        }}
        onMouseEnter={pauseOnHover ? () => (paused.current = true) : undefined}
        onMouseLeave={pauseOnHover ? () => (paused.current = false) : undefined}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            width: "max-content",
            gap: `${gap}px`,
            willChange: "transform",
            opacity: ready ? 1 : 0, // hide until measured to avoid a flash
          }}
        >
          {Array.from({ length: copies * 2 }).map((_, i) => (
            <div
              key={i}
              ref={i === 0 ? unitRef : undefined}
              style={{ flex: "none", display: "flex", alignItems: "center" }}
            >
              {children}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
USAGE

// Classic left-scrolling text band
<Marquee speed={1.5} gap={48} className="bg-zinc-200 py-6">
  <h2 className="text-5xl font-bold uppercase">Web Developer</h2>
  <img src="/star.svg" alt="" className="w-6" />
  <h2 className="text-5xl font-bold uppercase">UI Designer</h2>
  <img src="/star.svg" alt="" className="w-6" />
  <h2 className="text-5xl font-bold uppercase">Engineer</h2>
  <img src="/star.svg" alt="" className="w-6" />
</Marquee>

// Reverses with the page's scroll direction, slanted, pauses on hover
<Marquee reverseOnScroll angle={-4} speed={2} pauseOnHover gap={64} className="bg-blue-600 text-white py-6">
  <span className="text-4xl font-medium">Available for work</span>
</Marquee>

// Logo strip scrolling right
<Marquee direction="right" speed={0.8} gap={80}>
  <img src="/logo1.svg" alt="" className="h-10" />
  <img src="/logo2.svg" alt="" className="h-10" />
</Marquee>
---------------------------------------------------------------------------- */
