"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface AvatarProfileProps {
  imageUrl: string;
  imageAlt: string;
  fallbackText: string;
  className?: string;
}

export function AvatarProfile({
  imageUrl,
  imageAlt,
  fallbackText,
  className,
}: AvatarProfileProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const hasError = failedImageUrl === imageUrl;

  return (
    <div
      className={cn(
        "flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface",
        className,
      )}
    >
      {hasError || !imageUrl ? (
        <span className="text-xl font-medium uppercase tracking-wider text-fg-muted">
          {fallbackText.slice(0, 3)}
        </span>
      ) : (
        <img
          src={imageUrl}
          alt={imageAlt || "User profile"}
          className="h-full w-full object-cover"
          onError={() => setFailedImageUrl(imageUrl)}
        />
      )}
    </div>
  );
}

export function AvatarDefaultPreview() {
  return (
    <div className="flex w-full justify-center">
      <AvatarProfile
        imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        imageAlt="User Profile"
        fallbackText="SP"
      />
    </div>
  );
}

export function AvatarDisplayStatesPreview() {
  return (
    <div className="flex items-center justify-center gap-6 flex-wrap w-full">
      {/* 1. Active Photo State */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-fg-muted">With Photo</span>
        <AvatarProfile
          imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
          imageAlt="User Profile"
          fallbackText="SP"
        />
      </div>

      {/* 2. Automatic Text Fallback State */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-fg-muted">Fallback Triggered</span>
        <AvatarProfile
          imageUrl="https://invalid-link-example.com/broken-image.jpg"
          imageAlt="User Profile"
          fallbackText="JD"
        />
      </div>

      {/* 3. Empty String State */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-xs text-fg-muted">No Photo Provided</span>
        <AvatarProfile
          imageUrl=""
          imageAlt="Guest User"
          fallbackText="?"
        />
      </div>
    </div>
  );
}


export function AvatarFallbackPreview() {
  return (
    <div className="flex w-full justify-center">
      <AvatarProfile imageUrl="" imageAlt="User Profile" fallbackText="JD" />
    </div>
  );
}

export function AvatarScalesPreview() {
  return (
    <div className="flex w-full items-center justify-center gap-4">
      <AvatarProfile
        imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        imageAlt="Small profile layout"
        fallbackText="SM"
        className="h-10 w-10 text-xs"
      />
      <AvatarProfile
        imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        imageAlt="Medium profile layout"
        fallbackText="MD"
        className="h-14 w-14 text-sm"
      />
      <AvatarProfile
        imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        imageAlt="Large profile layout"
        fallbackText="LG"
        className="h-24 w-24 text-2xl"
      />
    </div>
  );
}
