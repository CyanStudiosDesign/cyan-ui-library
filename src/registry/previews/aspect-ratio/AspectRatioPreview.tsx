"use client";

import * as React from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { FluidButton } from "@/components/blocks/glass-button";
import { playSound } from "@/lib/sound-engine";

const LANDSCAPE_IMAGE = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60";
const AVATAR_IMAGE = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60";
const NATURE_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFKIVw6RGCv5Tq5yRoVVDjqk8jGLC53hcC7g&s";
const VIDEO_EMBED = "https://www.youtube.com/embed/dQw4w9WgXcQ";

const RATIOS = [
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "1:1", label: "1:1", ratio: 1 },
] as const;

export function AspectRatioDefaultPreview() {
  const [selected, setSelected] = React.useState<(typeof RATIOS)[number]>(
    RATIOS[0],
  );

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="w-full max-w-[260px] overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
        <AspectRatio
          ratio={selected.ratio}
          className="transition-[aspect-ratio] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <img
            src={LANDSCAPE_IMAGE}
            alt="Landscape"
            className="h-full w-full object-cover"
          />
        </AspectRatio>
      </div>

      <div className="flex items-center gap-2">
        {RATIOS.map((item) => {
          const active = item.id === selected.id;
          return (
            <FluidButton
              key={item.id}
              size="sm"
              material={active ? "tinted" : "clear"}
              color={active ? "#ffffff" : undefined}
              className={active ? "!text-black" : undefined}
              onClick={() => {
                setSelected(item);
                playSound("tick", { volume: 0.45 });
              }}
            >
              {item.label}
            </FluidButton>
          );
        })}
      </div>
    </div>
  );
}

export function AspectRatioMediaPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* 1. Widescreen (16:9) */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-fg-muted">Widescreen (16:9)</span>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <AspectRatio ratio={16 / 9}>
            <img 
              src={LANDSCAPE_IMAGE} 
              alt="Landscape" 
              className="h-full w-full object-cover" 
            />
          </AspectRatio>
        </div>
      </div>

      {/* 2. Square (1:1) */}
      <div className="flex flex-col gap-1.5 w-48">
        <span className="text-xs font-semibold text-fg-muted">Square Card (1:1)</span>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <AspectRatio ratio={1}>
            <img 
              src={AVATAR_IMAGE} 
              alt="Avatar" 
              className="h-full w-full object-cover" 
            />
          </AspectRatio>
        </div>
      </div>
    </div>
  );
}

export function AspectRatioEmbedsPreview() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-xl mx-auto">
      

      {/* 1. Interactive Video Player Iframe (16:9) */}
      <div className="overflow-hidden rounded-xl border border-border bg-card w-full">
        <AspectRatio ratio={16 / 9}>
          <iframe
            src={VIDEO_EMBED}
            title="Video Player"
            className="h-full w-full border-0"
            allowFullScreen
          />
        </AspectRatio>
      </div>
    </div>
  );
}

// Retained layout hooks for backwards preview configurations
export function AspectRatioVideoPreview() { return <AspectRatioEmbedsPreview />; }
export function AspectRatioLandscapePreview() { return <AspectRatioDefaultPreview />; }
export function AspectRatioStandardPreview() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card mx-auto">
      <AspectRatio ratio={4 / 3}>
        <img src={NATURE_IMAGE} alt="Nature shot" className="h-full w-full object-cover" />
      </AspectRatio>
    </div>
  );
}
export function AspectRatioSquarePreview() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card mx-auto">
      <AspectRatio ratio={1}>
        <img src={AVATAR_IMAGE} alt="Avatar portrait" className="h-full w-full object-cover" />
      </AspectRatio>
    </div>
  );
}
export function AspectRatioCinemaPreview() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card mx-auto">
      <AspectRatio ratio={21 / 9}>
        <img src={LANDSCAPE_IMAGE} alt="Ultrawide presentation layout" className="h-full w-full object-cover" />
      </AspectRatio>
    </div>
  );
}