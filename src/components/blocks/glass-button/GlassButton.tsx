"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function GlassButton({
  children,
  className,
  ...props
}: GlassButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden",

        
        "px-8 py-3",

      
        "rounded-2xl",

        
        "backdrop-blur-2xl",
        "bg-white/10",
        "border border-white/30",

        
        "shadow-[0_8px_32px_rgba(31,38,135,0.25)]",

        
        "transition-all duration-300",
        "hover:scale-105",
        "hover:bg-white/20",
        "active:scale-95",

        "text-white font-medium",

       
        "focus-ring-visible",

        className
      )}
     
    >
     
      <div
        className="
          absolute
          inset-0
          rounded-2xl
          bg-gradient-to-br
          from-white/40
          via-white/10
          to-transparent
          pointer-events-none
        "
      />

     
      <div
        className="
          absolute
          -left-1/2
          top-0
          h-full
          w-1/2
          skew-x-[-20deg]
          bg-white/30
          blur-xl
          transition-all
          duration-700
          group-hover:left-[140%]
        "
      />

      <span className="relative z-10">{children}</span>
    </button>
  );
}