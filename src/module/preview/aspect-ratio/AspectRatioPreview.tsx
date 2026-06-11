"use client";

import { AspectRatio } from "@/components/ui/aspect-ratio/AspectRatio";

const LANDSCAPE_IMAGE = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60";
const AVATAR_IMAGE = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60";
const NATURE_IMAGE = "https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=";
const VIDEO_EMBED = "https://www.youtube.com/embed/dQw4w9WgXcQ";

export function AspectRatioVideoPreview() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card">
      <AspectRatio ratio={16 / 9}>
        <iframe
          src={VIDEO_EMBED}
          className="h-full w-full"
          allowFullScreen
          title="Video preview"
        />
      </AspectRatio>
    </div>
  );
}

export function AspectRatioLandscapePreview() {
  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-card">
      <AspectRatio ratio={16 / 9}>
        <img 
          src={LANDSCAPE_IMAGE} 
          alt="Landscape view" 
          className="h-full w-full object-cover" 
        />
      </AspectRatio>
    </div>
  );
}

export function AspectRatioStandardPreview() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card">
      <AspectRatio ratio={4 / 3}>
        <img 
          src={NATURE_IMAGE} 
          alt="Nature shot" 
          className="h-full w-full object-cover" 
        />
      </AspectRatio>
    </div>
  );
}

export function AspectRatioSquarePreview() {
  return (
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-border bg-card">
      <AspectRatio ratio={1}>
        <img 
          src={AVATAR_IMAGE} 
          alt="Avatar portrait" 
          className="h-full w-full object-cover" 
        />
      </AspectRatio>
    </div>
  );
}