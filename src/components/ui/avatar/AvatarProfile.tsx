"use client";
import { useState } from "react";
import type { HTMLAttributes, ImgHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export interface AvatarProfileProps extends HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  imageAlt: string;
  fallbackText: string;
  imageClassName?: string;
  imageProps?: Omit<
    ImgHTMLAttributes<HTMLImageElement>,
    "src" | "alt" | "className" | "onError"
  >;
}

const AvatarProfile = ({
  imageUrl,
  imageAlt,
  fallbackText,
  className,
  imageClassName,
  imageProps,
  ...props
}: AvatarProfileProps) => {
  const [ifImageError, setIfImageError] = useState(false);

  return (
    <div
      className={cn(
        "relative h-14 w-14 shrink-0 overflow-hidden rounded-[var(--radius-full)] border border-[var(--color-border)]",
        className,
      )}
      {...props}
    >
      {!ifImageError ? (
        // Native image keeps the component compatible with any React framework.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          {...imageProps}
          src={imageUrl}
          alt={imageAlt}
          loading={imageProps?.loading ?? "lazy"}
          decoding={imageProps?.decoding ?? "async"}
          className={cn(
            "h-full w-full rounded-[var(--radius-full)] object-cover",
            imageClassName,
          )}
          onError={() => setIfImageError(true)}
        />
      ) : (
        <div
          className="
            h-full w-full
            flex items-center justify-center
            bg-[var(--color-subtle)]
            text-[var(--color-fg)]
            text-[var(--text-sm)]
            font-[var(--font-medium)]
          "
        >
          {fallbackText}
        </div>
      )}
    </div>
  );
};

export default AvatarProfile;
