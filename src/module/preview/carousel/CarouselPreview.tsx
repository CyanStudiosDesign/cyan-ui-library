"use client";

import * as React from "react";
import { Carousel } from "@/components/ui/carousel/Carousel";

// --- Shared Presentation Slides ---
const basicSlides = [
  <div key="1" className="h-64 bg-primary/10 text-primary flex items-center justify-center font-bold text-xl rounded-xl">Slide 1</div>,
  <div key="2" className="h-64 bg-info/10 text-info flex items-center justify-center font-bold text-xl rounded-xl">Slide 2</div>,
  <div key="3" className="h-64 bg-success/10 text-success flex items-center justify-center font-bold text-xl rounded-xl">Slide 3</div>,
];

const productSlides = [
  <div key="A" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product A</div>,
  <div key="B" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product B</div>,
  <div key="C" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product C</div>,
  <div key="D" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product D</div>,
  <div key="E" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product E</div>,
  <div key="F" className="p-6 bg-surface border border-border rounded-xl text-fg text-center shadow-sm font-medium">Product F</div>,
];

const imageSlides = [
  <img key="img1" src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60" alt="Gallery 1" className="h-72 w-full object-cover rounded-lg" />,
  <img key="img2" src="https://images.unsplash.com/photo-1472214222541-d510753a4707?w=800&auto=format&fit=crop&q=60" alt="Gallery 2" className="h-72 w-full object-cover rounded-lg" />,
  <img key="img3" src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60" alt="Gallery 3" className="h-72 w-full object-cover rounded-lg" />,
];

const bannerSlides = [
  <div key="b1" className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner One</div>,
  <div key="b2" className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner Two</div>,
  <div key="b3" className="h-48 bg-neutral-900 text-white flex items-center justify-center text-lg rounded-xl">Announcements Banner Three</div>,
];


// --- Variant 1: Default (Outside Navigation with Dots) ---
export function CarouselDefaultPreview() {
  return (
    <div className="w-full max-w-xl px-12 mx-auto">
      <Carousel 
        slides={basicSlides}
        navStyle="outside"
        indicator="dots"
      />
    </div>
  );
}

// --- Variant 2: Multi-Item grid grid (Products / Grid layouts) ---
export function CarouselMultiItemPreview() {
  return (
    <div className="w-full max-w-4xl px-12 mx-auto">
      <Carousel 
        slides={productSlides}
        perView={3}
        scrollBy={3}
        gap={16}
        navStyle="outside"
        indicator="numbers"
      />
    </div>
  );
}

// --- Variant 3: Inline Media Gallery ---
export function CarouselGalleryPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <Carousel 
        slides={imageSlides}
        navStyle="inside"
        indicator="none"
      />
    </div>
  );
}

// --- Variant 4: Autoplay Announcement Banner ---
export function CarouselAutoplayPreview() {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <Carousel 
        slides={bannerSlides}
        autoplay
        interval={3000}
        speedFactor={0.06}
        navStyle="none"
        indicator="progress"
      />
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function CarouselArrangementsPreview() {
  return (
    <div className="flex flex-col gap-10 w-full max-w-4xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Single Card Layout</span>
        <Carousel 
          slides={basicSlides}
          navStyle="outside"
          indicator="dots"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Multi-Column Product Grid</span>
        <Carousel 
          slides={productSlides}
          perView={3}
          scrollBy={3}
          gap={16}
          navStyle="outside"
          indicator="numbers"
        />
      </div>
    </div>
  );
}

export function CarouselFeaturesPreview() {
  return (
    <div className="flex flex-col gap-10 w-full max-w-2xl mx-auto">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Overlaid Gallery Style</span>
        <Carousel 
          slides={imageSlides}
          navStyle="inside"
          indicator="none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-fg-muted">Auto-Cycling Banner Tracker</span>
        <Carousel 
          slides={bannerSlides}
          autoplay
          interval={3000}
          speedFactor={0.06}
          navStyle="none"
          indicator="progress"
        />
      </div>
    </div>
  );
}