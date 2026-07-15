import GetStarted from "@/module/home/GetStarted";
import GhostCursor from "@/module/home/GhostTrail";
import Hero from "@/module/home/hero/Hero";

export default function Home() {
  return (
    <main className="relative -mt-20 isolate overflow-hidden">
      <GhostCursor
        color="#0081A3"
        brightness={0.4}
        edgeIntensity={0}
        trailLength={20}
        inertia={0.5}
        grainIntensity={0.05}
        bloomStrength={0.1}
        bloomRadius={1}
        bloomThreshold={0.03}
        fadeDelayMs={1000}
        fadeDurationMs={1500}
        zIndex={10}
      />

      <div className="relative z-20">
        <Hero />
        <GetStarted />
      </div>
    </main>
  );
}
