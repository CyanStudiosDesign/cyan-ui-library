"use client";
import { useState } from "react";
import type { HTMLAttributes, ImgHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export interface AvatarProfileProps extends HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  imageAlt: string;
  fallbackText: string;
  hoverWavy?: boolean;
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
  hoverWavy = true,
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
        hoverWavy &&
          "transition-transform duration-300 ease-[cubic-bezier(0.34,1.38,0.64,1)] hover:scale-[1.08]",
        className,
      )}
      {...props}
    >
      {!ifImageError && imageUrl.trim().length > 0 ? (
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
