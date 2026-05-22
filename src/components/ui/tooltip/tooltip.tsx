"use client";

import { useState } from "react";

type TooltipProps = {
  children: React.ReactNode;
  tooltipText: string;
};
export default function Tooltip({ children, tooltipText }: TooltipProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  function handleMouseEnter() {
    // Show tooltip
    setShowTooltip(true);
  }

  function handleMouseLeave() {
    // Hide tooltip
    setShowTooltip(false);
  }
  return (
    <div
      className="relative inline-flex"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {showTooltip && (
        <div
          className={`absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white p-2 rounded-2xl whitespace-nowrap transition-all duration-200
    ${showTooltip ? "opacity-100 visible" : "opacity-0 invisible"}
  `}
        >
          {tooltipText}
        </div>
      )}
    </div>
  );
}
