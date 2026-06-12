"use client";

import React, { useState, useEffect } from "react";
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
  const [hasError, setHasError] = useState(false);

  // Reset error state if the image source changes dynamically
  useEffect(() => {
    setHasError(false);
  }, [imageUrl]);

  return (
    <div
      className={cn(
        "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface",
        className,
      )}
    >
      {hasError || !imageUrl ? (
        <span className="text-sm font-medium uppercase tracking-wider text-fg-muted">
          {fallbackText.slice(0, 3)}
        </span>
      ) : (
        <img
          src={imageUrl}
          alt={imageAlt || "User profile"}
          className="h-full w-full object-cover"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}

export function AvatarDefaultPreview() {
  return (
    <AvatarProfile
      imageUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
      imageAlt="User Profile"
      fallbackText="SP"
    />
  );
}

export function AvatarFallbackPreview() {
  return (
    <AvatarProfile
      imageUrl="data:image/jpeg;base64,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"
      imageAlt="User Profile"
      fallbackText="JD"
    />
  );
}
