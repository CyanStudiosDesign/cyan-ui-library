"use client";

import React, { useState } from "react";
import { cn } from "@/lib/cn";

export interface RatingHalfProps {
  totalStars?: number;
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  className?: string;
}

export const RatingHalf = ({
  totalStars = 5,
  value,
  onChange,
  readOnly = false,
  className,
}: RatingHalfProps) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const isInteractive = Boolean(onChange) && !readOnly;
  const displayValue = isInteractive ? (hoverValue ?? value) : value;

  const getStarValueFromPointer = (
    event: React.MouseEvent<HTMLElement>,
    index: number,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const isLeftHalf = event.clientX - rect.left < rect.width / 2;
    return index + (isLeftHalf ? 0.5 : 1);
  };

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      onMouseLeave={() => isInteractive && setHoverValue(null)}
    >
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        const full = displayValue >= starValue;
        const half = displayValue >= starValue - 0.5 && displayValue < starValue;

        if (!isInteractive) {
          return (
            <div key={index} className="relative">
              <Star filled={false} />
              {(full || half) && (
                <div
                  className="absolute inset-0 overflow-hidden text-yellow-400"
                  style={{ width: full ? "100%" : "50%" }}
                >
                  <Star filled />
                </div>
              )}
            </div>
          );
        }

        return (
          <button
            key={index}
            type="button"
            onMouseMove={(e) => setHoverValue(getStarValueFromPointer(e, index))}
            onClick={(e) => onChange?.(getStarValueFromPointer(e, index))}
            className="relative cursor-pointer transition-transform hover:scale-110 focus:outline-none"
          >
            <Star filled={false} />
            {(full || half) && (
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden text-yellow-400"
                style={{ width: full ? "100%" : "50%" }}
              >
                <Star filled />
              </div>
            )}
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
