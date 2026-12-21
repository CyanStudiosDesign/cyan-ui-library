"use client";

import { GlassButton } from "./GlassButton";

export default function GlassDemo() {
  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      gap-6
      bg-gradient-to-br
      from-cyan-500
      via-violet-600
      to-pink-500
      p-10
    "
    >
      <GlassButton>hiiii</GlassButton>

      <GlassButton>
        hahaha
      </GlassButton>

      <GlassButton>
      hehehehehehe
      </GlassButton>
    </div>
  );
}