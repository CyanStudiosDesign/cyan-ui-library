"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";

export function HarbourSymbol({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const leftGrad = `${uid}-left`;
  const foldGrad = `${uid}-fold`;
  const ribbonGrad = `${uid}-ribbon`;
  const rightGrad = `${uid}-right`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={cn("h-9 w-9 shrink-0", className)}
      fill="none"
    >
      <defs>
        <linearGradient id={leftGrad} x1="18" y1="12" x2="38" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d4d4d8" />
        </linearGradient>
        <linearGradient id={foldGrad} x1="20" y1="54" x2="48" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#27272a" />
          <stop offset="100%" stopColor="#a1a1aa" />
        </linearGradient>
        <linearGradient id={ribbonGrad} x1="22" y1="64" x2="78" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#52525b" />
          <stop offset="48%" stopColor="#f4f4f5" />
          <stop offset="100%" stopColor="#a1a1aa" />
        </linearGradient>
        <linearGradient id={rightGrad} x1="63" y1="42" x2="82" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d4d4d8" />
          <stop offset="100%" stopColor="#71717a" />
        </linearGradient>
      </defs>

      {/* Left vertical wing */}
      <path
        d="M18 32C18 26.5 21.5 22.5 26 18.5L37 9V55C26 57.5 18 59.5 18 52V32Z"
        fill={`url(#${leftGrad})`}
      />

      {/* Bottom-left inner fold shadow */}
      <path
        d="M18 52C18 62.5 26.5 69.5 39 67L48 62L37 54C26 56.5 18 58 18 52Z"
        fill={`url(#${foldGrad})`}
      />

      {/* Right vertical wing */}
      <path
        d="M63 45C74 42.5 82 40.5 82 48V68C82 73.5 78.5 77.5 74 81.5L63 91V45Z"
        fill={`url(#${rightGrad})`}
      />

      {/* Sweeping diagonal ribbon bridge */}
      <path
        d="M18 52C18 62 27 68 38.5 65.5C47.5 63.5 54 55 61 48.5C68 42 75 41.5 82 48C82 37.5 73.5 31.5 62 34.5C52.5 37 46 46 39 52.5C32 58.5 24 58.5 18 52Z"
        fill={`url(#${ribbonGrad})`}
      />
    </svg>
  );
}

export function HarbourFullLogo({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-3.5 select-none", className)}>
      <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-[#09090b]">
        <HarbourSymbol className="h-7 w-7" />
      </span>
      <span className="text-2xl font-semibold tracking-tight text-fg [[data-theme=dark]_&]:text-white">
        Harbour
      </span>
    </div>
  );
}
