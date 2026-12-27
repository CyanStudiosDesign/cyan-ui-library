"use client";

import React, { useState } from "react";
import { cn } from "@/lib/cn";

export interface RatingFullProps {
  totalStars?: number;
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  className?: string;
}

export const RatingFull = ({
  totalStars = 5,
  value,
  onChange,
  readOnly = false,
  className,
}: RatingFullProps) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const isInteractive = Boolean(onChange) && !readOnly;
  const displayValue = isInteractive ? (hoverValue ?? value) : value;

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        const filled = displayValue >= starValue;

        if (!isInteractive) {
          return (
            <span key={index} className="inline-flex">
              <Star filled={filled} />
            </span>
          );
        }

        return (
          <button
            key={index}
            type="button"
            onClick={() => onChange?.(starValue)}
            onMouseEnter={() => setHoverValue(starValue)}
            onMouseLeave={() => setHoverValue(null)}
            className="cursor-pointer transition-transform hover:scale-110 focus:outline-none"
          >
            <Star filled={filled} />
          </button>
        );
      })}
    </div>
  );
};

const Star = ({ filled }: { filled: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    className={cn(
      "h-6 w-6 transition-colors",
      filled ? "text-yellow-400" : "text-fg/15",
    )}
    fill="currentColor"
    stroke="none"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);
