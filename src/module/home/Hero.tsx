"use client";

// ─── Glass tile highlight paths (12 unique SVG arcs) ─────────────────────────
const TILE_CURVES = [
  { d: "M 8,60 Q 30,8 72,22", w: 1.8 },
  { d: "M 12,70 Q 50,5 78,32", w: 1.6 },
  { d: "M 5,45 Q 28,12 65,18", w: 2.0 },
  { d: "M 18,72 Q 55,18 80,45", w: 1.5 },
  { d: "M 6,38 Q 25,8 70,28", w: 1.9 },
  { d: "M 10,65 Q 40,10 75,35", w: 1.7 },
  { d: "M 4,50 Q 32,6 68,24", w: 2.1 },
  { d: "M 15,68 Q 48,14 76,40", w: 1.6 },
  { d: "M 8,42 Q 30,10 72,30", w: 1.8 },
  { d: "M 12,62 Q 44,8 78,36", w: 2.0 },
  { d: "M 6,55 Q 26,12 66,20", w: 1.5 },
  { d: "M 20,70 Q 52,20 80,50", w: 1.7 },
];

function GlassTile({ index }: { index: number }) {
  const curve = TILE_CURVES[index % TILE_CURVES.length];
  // Alternate the depth per tile for subtle variation using canvas and surface blends
  const depths = [
    "linear-gradient(to bottom right, var(--color-surface), var(--color-canvas))",
    "linear-gradient(to bottom right, var(--color-canvas), var(--color-surface))",
    "linear-gradient(to bottom right, color-mix(in srgb, var(--color-surface) 80%, var(--color-canvas)), var(--color-canvas))",
    "linear-gradient(to bottom right, var(--color-surface), color-mix(in srgb, var(--color-canvas) 80%, var(--color-surface)))",
  ];
  const depth = depths[index % depths.length];

  return (
    <div
      className="aspect-square rounded-xl relative overflow-hidden"
      style={{
        background: depth,
        boxShadow:
          "inset 0 1px 0 color-mix(in srgb, var(--color-border) 40%, transparent), inset 0 -1px 0 var(--color-border)",
      }}
    >
      {/* Ambient glow per tile */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background:
            "radial-gradient(ellipse at 30% 25%, color-mix(in srgb, var(--color-secondary) 18%, transparent) 0%, transparent 65%)",
        }}
      />
      {/* Curved reflection highlight */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter
            id={`glow-${index}`}
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Soft glow behind the stroke */}
        <path
          d={curve.d}
          stroke="color-mix(in srgb, var(--color-secondary) 25%, transparent)"
          strokeWidth={curve.w + 3}
          strokeLinecap="round"
          fill="none"
        />
        {/* Primary bright stroke */}
        <path
          d={curve.d}
          stroke="color-mix(in srgb, var(--color-secondary) 75%, transparent)"
          strokeWidth={curve.w}
          strokeLinecap="round"
          fill="none"
          filter={`url(#glow-${index})`}
        />
      </svg>
      {/* Top-left edge sheen */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in srgb, var(--color-fg-inverse) 15%, transparent) 40%, transparent)",
        }}
      />
    </div>
  );
}

function HalftoneCard() {
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, var(--color-surface) 0%, color-mix(in srgb, var(--color-surface) 50%, var(--color-canvas)) 50%, var(--color-canvas) 100%)",
      }}
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in srgb, var(--color-secondary) 50%, transparent) 1.2px, transparent 1.2px)",
          backgroundSize: "9px 9px",
        }}
      />
      {/* Dark silhouette blob in center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 50% 62%, color-mix(in srgb, var(--color-inverse) 85%, transparent) 20%, color-mix(in srgb, var(--color-inverse) 60%, transparent) 55%, transparent 80%)",
        }}
      />
      {/* Shoulder silhouette shape */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: "120%",
          height: "60%",
          background:
            "radial-gradient(ellipse 80% 100% at 50% 100%, color-mix(in srgb, var(--color-inverse) 95%, transparent) 0%, color-mix(in srgb, var(--color-inverse) 70%, transparent) 50%, transparent 80%)",
        }}
      />
      {/* Purple edge glow */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          boxShadow:
            "inset 0 0 30px color-mix(in srgb, var(--color-secondary) 20%, transparent)",
        }}
      />
    </div>
  );
}

function BlobCard() {
  return (
    <div
      className="w-full h-full relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
      }}
    >
      {/* Main liquid blob highlight */}
      <div
        className="absolute"
        style={{
          width: "160px",
          height: "160px",
          bottom: "-50px",
          left: "-20px",
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-canvas) 55%, transparent) 0%, color-mix(in srgb, var(--color-secondary) 45%, transparent) 35%, transparent 70%)",
          filter: "blur(6px)",
          borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%",
        }}
      />
      {/* Secondary sheen top-right */}
      <div
        className="absolute"
        style={{
          width: "100px",
          height: "80px",
          top: "-20px",
          right: "-10px",
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-canvas) 40%, transparent) 0%, transparent 65%)",
          filter: "blur(10px)",
        }}
      />
      {/* Specular highlight */}
      <div
        className="absolute"
        style={{
          width: "80px",
          height: "40px",
          bottom: "30px",
          left: "30px",
          background:
            "radial-gradient(ellipse, color-mix(in srgb, var(--color-canvas) 60%, transparent) 0%, color-mix(in srgb, var(--color-canvas) 20%, transparent) 40%, transparent 70%)",
          filter: "blur(3px)",
          transform: "rotate(-20deg)",
          borderRadius: "50%",
        }}
      />
      {/* Overall glass sheen */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(220deg, color-mix(in srgb, var(--color-canvas) 12%, transparent) 0%, transparent 45%)",
        }}
      />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative h-[calc(100vh-5rem)] overflow-hidden flex items-center transition-colors duration-300">
      {/* ── Layout ──────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 lg:px-16 flex items-center gap-8 min-h-screen py-24">
        {/* Left content */}
        <div className="shrink-0 w-full lg:w-120">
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
                style={{ backgroundColor: "var(--color-success)" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: "var(--color-success)" }}
              />
            </span>
            <span
              className="text-sm font-medium tracking-wide"
              style={{ color: "var(--color-fg-muted)" }}
            >
              Trusted by 27+ developers
            </span>
          </div>

          {/* Heading */}
          <h1
            className="font-semibold leading-[1.02] mb-7 tracking-normal"
            style={{
              fontSize: "clamp(42px, 4vw, 70px)",
              color: "var(--color-fg)",
            }}
          >
            Design sites
            <br />
            in{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(95deg, var(--color-secondary) 0%, var(--color-primary) 100%)",
              }}
            >
              minutes.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-base leading-relaxed mb-10 max-w-105"
            style={{ color: "var(--color-fg-muted)" }}
          >
            50+ unique components. <br /> Copy, paste and ship websites that
            actually convert
          </p>

          {/* CTA buttons */}
          <div className="flex items-center gap-4 mb-7 flex-wrap">
            <button
              className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-150 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                letterSpacing: "-0.01em",
                background: "var(--color-primary)",
                color: "var(--color-primary-fg)",
              }}
            >
              Star on Github
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            <button
              className="inline-flex items-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-150 hover:bg-(--color-subtle) hover:scale-[1.02] active:scale-[0.98]"
              style={{
                border: "1px solid var(--color-border)",
                letterSpacing: "-0.01em",
                color: "var(--color-fg)",
              }}
            >
              Browse Docs
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Fine print */}
          <p className="text-sm" style={{ color: "var(--color-fg-subtle)" }}>
            Open Source Code&nbsp;·&nbsp;Lifetime updates&nbsp;·&nbsp;Unlimited
            projects
          </p>
        </div>

        {/* ── Right — floating cards ─────────────────────────── */}
        <div
          className="hidden lg:block flex-1 relative"
          style={{ height: "580px" }}
        >
          {/* GlassTiles card — main */}
          <div
            className="absolute z-20 rounded-2xl overflow-hidden"
            style={{
              left: "40px",
              top: "0px",
              width: "320px",
              background: "var(--color-canvas)",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            {/* Card header */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: "1px solid var(--color-border)" }}
            >
              <span
                className="text-sm font-medium tracking-wide"
                style={{ color: "var(--color-fg)" }}
              >
                GlassTiles
              </span>
              <button
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                style={{ background: "var(--color-subtle)" }}
                aria-label="Open GlassTiles"
              >
                <svg
                  className="w-3.5 h-3.5"
                  style={{ color: "var(--color-fg-muted)" }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </button>
            </div>

            {/* Tile grid — 3 cols × 4 rows */}
            <div
              className="grid grid-cols-3 gap-1.5 p-3"
              style={{ background: "var(--color-surface)" }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <GlassTile key={i} index={i} />
              ))}
            </div>
          </div>

          {/* Halftone / portrait card — right, partially clipped */}
          <div
            className="absolute z-10 rounded-2xl overflow-hidden"
            style={{
              right: "-24px",
              top: "28px",
              width: "190px",
              height: "370px",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <HalftoneCard />
          </div>

          {/* Blob / liquid card — bottom */}
          <div
            className="absolute z-10 rounded-2xl overflow-hidden"
            style={{
              left: "60px",
              bottom: "0px",
              width: "288px",
              height: "148px",
              border: "1px solid var(--color-border)",
              boxShadow: "var(--shadow-md)",
            }}
          >
            <BlobCard />
          </div>
        </div>
      </div>
    </section>
  );
}
