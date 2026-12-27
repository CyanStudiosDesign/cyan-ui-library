"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { useDrawer } from "./DrawerContext";

export interface DrawerContentProps {
  children: React.ReactNode;
}

export function DrawerContent({ children }: DrawerContentProps) {
  const { 
    open, 
    setOpen, 
    isDragging, 
    setIsDragging, 
    currentOffset, 
    setCurrentOffset, 
    side,
    wavy,
  } = useDrawer();

  const [mounted, setMounted] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [startPos, setStartPos] = useState(0);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      const mountTimer = setTimeout(() => {
        setMounted(true);
      }, 0);
      const animationTimer = setTimeout(() => {
        setAnimateIn(true);
      }, 50);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(mountTimer);
        clearTimeout(animationTimer);
      };
    } else {
      document.body.style.overflow = "";
      const animationTimer = setTimeout(() => {
        setAnimateIn(false);
      }, 0);
      const timeout = setTimeout(() => {
        setMounted(false);
      }, 300);

      return () => {
        clearTimeout(animationTimer);
        clearTimeout(timeout);
      };
    }
  }, [open]);

  const handleStart = (clientCoord: number) => {
    setIsDragging(true);
    setStartPos(clientCoord);
  };

  const handleMove = (clientCoord: number) => {
    if (!isDragging) return;
    const delta = clientCoord - startPos;
    
    if (side === "bottom" && delta > 0) setCurrentOffset(delta);
    if (side === "top" && delta < 0) setCurrentOffset(delta);
    if (side === "right" && delta > 0) setCurrentOffset(delta);
    if (side === "left" && delta < 0) setCurrentOffset(delta);
  };

  const handleEnd = () => {
    const absOffset = Math.abs(currentOffset);
    if (absOffset > 100) {
      setOpen(false);
    }
    setIsDragging(false);
    setCurrentOffset(0);
  };

  if (!mounted) return null;

  const sideConfig = {
    bottom: {
      flexContext: "items-end justify-center",
      panelStyles: "w-full max-h-[85vh] rounded-t-radius border-t border-border",
      handleWrapper: "flex justify-center py-3 cursor-grab active:cursor-grabbing",
      handleBar: "h-1.5 w-16 rounded-full bg-subtle/80",
      closedTransform: "translateY(100%)",
      draggingTransform: `translateY(${currentOffset}px)`,
      getCoord: (e: React.MouseEvent | React.TouchEvent) => 'touches' in e ? e.touches[0].clientY : e.clientY
    },
    top: {
      flexContext: "items-start justify-center",
      panelStyles: "w-full max-h-[85vh] rounded-b-radius border-b border-border",
      handleWrapper: "flex justify-center py-3 cursor-grab active:cursor-grabbing order-last",
      handleBar: "h-1.5 w-16 rounded-full bg-subtle/80",
      closedTransform: "translateY(-100%)",
      draggingTransform: `translateY(${currentOffset}px)`,
      getCoord: (e: React.MouseEvent | React.TouchEvent) => 'touches' in e ? e.touches[0].clientY : e.clientY
    },
    right: {
      flexContext: "items-center justify-end",
      panelStyles: "h-full w-full sm:w-96 border-l border-border",
      handleWrapper: "flex items-center px-3 cursor-grab active:cursor-grabbing h-full",
      handleBar: "w-1.5 h-16 rounded-full bg-subtle/80",
      closedTransform: "translateX(100%)",
      draggingTransform: `translateX(${currentOffset}px)`,
      getCoord: (e: React.MouseEvent | React.TouchEvent) => 'touches' in e ? e.touches[0].clientX : e.clientX
    },
    left: {
      flexContext: "items-center justify-start",
      panelStyles: "h-full w-full sm:w-96 border-r border-border",
      handleWrapper: "flex items-center px-3 cursor-grab active:cursor-grabbing h-full order-last",
      handleBar: "w-1.5 h-16 rounded-full bg-subtle/80",
      closedTransform: "translateX(-100%)",
      draggingTransform: `translateX(${currentOffset}px)`,
      getCoord: (e: React.MouseEvent | React.TouchEvent) => 'touches' in e ? e.touches[0].clientX : e.clientX
    }
  };

  const config = sideConfig[side];

  return createPortal(
    <div className={cn("fixed inset-0 z-[9999] flex", config.flexContext)}>
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "absolute inset-0 bg-overlay backdrop-blur-xs",
          "transition-opacity duration-300 ease-out",
          animateIn ? "opacity-100" : "opacity-0"
        )}
      />

      <div
        ref={drawerRef}
        className={cn(
          "relative z-[10000] flex bg-surface text-fg shadow-lg will-change-transform",
          side === "left" || side === "right" ? "flex-row" : "flex-col",
          config.panelStyles,
          !isDragging && (wavy ? "transition-transform duration-[420ms]" : "transition-transform duration-300")
        )}
        style={{
          transform: isDragging
            ? config.draggingTransform
            : animateIn
              ? "translate(0px, 0px)"
              : config.closedTransform,
          transitionTimingFunction: isDragging
            ? "none"
            : wavy
              ? "cubic-bezier(0.34, 1.38, 0.64, 1)"
              : "cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
      >
        <div
          className={cn("select-none shrink-0", config.handleWrapper)}
          onMouseDown={(e) => handleStart(config.getCoord(e))}
          onMouseMove={(e) => handleMove(config.getCoord(e))}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={(e) => handleStart(config.getCoord(e))}
          onTouchMove={(e) => handleMove(config.getCoord(e))}
          onTouchEnd={handleEnd}
        >
          <div className={config.handleBar} />
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-14 pb-8 pt-2">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
