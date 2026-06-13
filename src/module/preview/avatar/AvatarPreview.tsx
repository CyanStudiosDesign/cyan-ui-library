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

  useEffect(() => {
    setHasError(false);
  }, [imageUrl]);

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
      imageUrl=""
      imageAlt="User Profile"
      fallbackText="JD"
    />
  );
}
