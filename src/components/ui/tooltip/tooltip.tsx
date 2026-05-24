"use client";
import { useState } from "react";
type TooltipPosition = "top" | "bottom" | "left" | "right";
type TooltipProps = {
  children: React.ReactNode;
  tooltipText: string;
  position?: TooltipPosition;
};
const positionStyles: Record<TooltipPosition, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};
export default function Tooltip({
  children,
  tooltipText,
  position = "top",
}: TooltipProps) {
  const [show, setShow] = useState(false);
  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      <div
        role="tooltip"
        className={`p-3 bg-primary absolute z-[--z-popover] whitespace-nowrap  text-[--text-sm] font-[--font-medium] border border-[--color-border] shadow-[--shadow-sm] ${positionStyles[position]} ${show ? "opacity-100 visible" : "opacity-0 invisible"} `}
      >
        {tooltipText}
      </div>
    </div>
  );
}
