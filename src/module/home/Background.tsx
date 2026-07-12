// components/Background.jsx
// Wrap any section or your entire layout with this.
//
// Usage examples:
//   <Background />                          — dots only, no glow
//   <Background glow="right" />             — dots + theme glow on the right (hero default)
//   <Background glow="left" />              — dots + glow on the left
//   <Background glow="center" />            — dots + centered glow
//   <Background glow="top-right" />         — dots + glow in top-right corner
//   <Background color="#2563eb" />          — custom glow color (supports hex or var(--color-x))
//   <Background intensity="strong" />       — stronger glow (subtle | default | strong)
//   <Background dots={false} />             — glow only, no dots
//   <Background className="fixed inset-0" /> — pin behind entire page

type BackgroundGlow =
  | "right"
  | "left"
  | "center"
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "none";
type BackgroundIntensity = "subtle" | "default" | "strong";
type BackgroundProps = {
  glow?: BackgroundGlow;
  color?: string;
  intensity?: BackgroundIntensity;
  dots?: boolean;
  className?: string;
};

const opacityMap: Record<BackgroundIntensity, number> = {
  subtle: 0.22,
  default: 0.36,
  strong: 0.52,
};

const positionMap: Record<BackgroundGlow, string | null> = {
  right: "68% 40%",
  left: "32% 40%",
  center: "50% 50%",
  "top-right": "75% 20%",
  "top-left": "25% 20%",
  "bottom-right": "75% 80%",
  "bottom-left": "25% 80%",
  none: null,
};

export default function Background({
  // Glow position: "right" | "left" | "center" | "top-right" | "top-left" | "bottom-right" | "bottom-left" | "none"
  glow = "none",
  // Glow accent color (defaults to your theme's secondary color)
  color = "var(--color-secondary)",
  // Glow intensity: "subtle" | "default" | "strong"
  intensity = "default",
  // Toggle dot pattern
  dots = true,
  // Extra classes — e.g. "fixed inset-0 -z-10" to pin behind whole page
  className = "absolute inset-0 pointer-events-none transition-colors duration-300",
}: BackgroundProps) {
  const alpha = opacityMap[intensity] ?? 0.36;

  // Map glow position to CSS radial-gradient origin
  const glowOrigin = positionMap[glow] ?? null;

  // Using CSS color-mix lets us handle both hex strings and CSS variables seamlessly
  // without needing complex JS rgb parsing logic.
  const glowStyle = glowOrigin
    ? {
        background: `radial-gradient(ellipse at ${glowOrigin},
                color-mix(in srgb, ${color} ${alpha * 100}%, transparent) 0%,
                color-mix(in srgb, ${color} ${alpha * 45}%, transparent) 38%,
                transparent 65%)`,
      }
    : null;

  return (
    <div className={className} aria-hidden="true">
      {/* Base fill so the section adapts to light/dark canvas */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{ backgroundColor: "var(--color-canvas)" }}
      />

      {/* Dot pattern */}
      {dots && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, color-mix(in srgb, var(--color-fg) 8%, transparent) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
      )}

      {/* Glow layer */}
      {glowStyle && <div className="absolute inset-0" style={glowStyle} />}
    </div>
  );
}
