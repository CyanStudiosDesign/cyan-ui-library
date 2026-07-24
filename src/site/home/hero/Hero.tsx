"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type MouseEvent } from "react";

import LaserFlow from "../laser-flow";
import { SplitText } from "@/components/text/split-text";

type RevealImageStyle = CSSProperties & {
  "--mx": string;
  "--my": string;
};

export default function Hero() {
  const revealImgRef = useRef<HTMLImageElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const image = revealImgRef.current;

    if (!image) return;

    image.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    image.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  function hideReveal() {
    const image = revealImgRef.current;

    if (!image) return;

    image.style.setProperty("--mx", "-9999px");
    image.style.setProperty("--my", "-9999px");
  }

  const revealImageStyle: RevealImageStyle = {
    "--mx": "-9999px",
    "--my": "-9999px",
    WebkitMaskImage:
      "radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)",
    maskImage:
      "radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };

  return (
    <section
      className="relative isolate overflow-hidden text-fg"
      onMouseMove={handleMouseMove}
      onMouseLeave={hideReveal}
    >
      <div className="absolute inset-x-0 h-[150vh] z-0" aria-hidden="true">
        <LaserFlow
          horizontalBeamOffset={0.1}
          verticalBeamOffset={0}
          color="#0081A3"
          horizontalSizing={0.5}
          verticalSizing={2}
          wispDensity={1}
          wispSpeed={15}
          wispIntensity={5}
          flowSpeed={0.35}
          flowStrength={0.25}
          fogIntensity={0.45}
          fogScale={0.3}
          fogFallSpeed={0.6}
          decay={1.1}
          falloffStart={1.2}
        />
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={revealImgRef}
        src="/ComponentsDemo.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[75vh] w-full object-cover opacity-30 mix-blend-lighten"
        style={revealImageStyle}
      />

      <div className="relative z-20 mx-auto w-11/12 max-w-7xl pt-[75vh] pb-6">
        <div className="absolute left-0 top-[32.5vh] w-3/4 max-w-xl -translate-y-1/2 md:w-full">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 mb-10"
            style={{
              border: "1px solid var(--color-border)",
              background: "var(--color-surface)",
            }}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ backgroundColor: "var(--color-secondary)" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: "var(--color-secondary)" }}
              />
            </span>
            <span
              className="text-sm font-medium tracking-wide"
              style={{ color: "var(--color-fg-muted)" }}
            >
              Trusted by 27+ developers
            </span>
          </div>
          <br />

          <SplitText
            text="Design sites in minutes"
            splitType="chars"
            trigger="in-view"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.055 }}
            viewport={{ once: true, amount: 0.35 }}
            className="text-3xl font-semibold text-fg"
          />
          <br />
          <div className="mt-4">
            <SplitText
              text="Cyan UI brings accessible components, thoughtful motion, and
            flexible patterns together in one developer-friendly library."
              splitType="lines"
              trigger="in-view"
              initial={{ opacity: 0, y: 20 }}
              delay={1.6}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, staggerChildren: 0.055 }}
              viewport={{ once: true, amount: 0.35 }}
              className="text-md text-fg-muted"
            />
          </div>
          <Link
            href="/components"
            className="focus-ring-visible mt-8 inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-primary bg-primary px-8 text-sm font-semibold tracking-wide text-primary-fg transition-[background-color,transform] duration-200 hover:-translate-y-1 hover:bg-primary-hover motion-reduce:transition-none"
          >
            <span>Browse Components</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-linear-to-b from-secondary via-secondary/70 to-transparent p-0.5 shadow-lg">
          <div className="relative h-full w-full overflow-hidden rounded-md bg-canvas">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/CyanTerminal.png"
              alt="Cyan UI component workspace"
              className="block h-full w-full object-contain"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-canvas/10 to-canvas"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
