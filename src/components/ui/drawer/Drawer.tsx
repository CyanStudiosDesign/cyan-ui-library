"use client";

import React, { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface DrawerProps {
  children: React.ReactNode;
  trigger?: React.ReactNode;
}

const Drawer = ({ children, trigger }: DrawerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [currentY, setCurrentY] = useState(0);
  const [shouldRender, setShouldRender] = useState(false);
  const [isAnimateIn, setIsAnimateIn] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const onClose = () => setIsOpen(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsAnimateIn(true));
      });
      document.body.style.overflow = "hidden";
      return () => cancelAnimationFrame(raf);
    } else {
      setIsAnimateIn(false);
      document.body.style.overflow = "";
      const timer = setTimeout(() => setShouldRender(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleStart = (clientY: number) => {
    setIsDragging(true);
    setStartY(clientY);
    setCurrentY(0);
  };

  const handleMove = (clientY: number) => {
    if (!isDragging) return;
    const deltaY = clientY - startY;
    if (deltaY > 0) setCurrentY(deltaY);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    if (currentY > 100) onClose();
    setIsDragging(false);
    setCurrentY(0);
  };

  return (
    <>
      {/* Trigger */}
      <div onClick={() => setIsOpen(true)}>{trigger}</div>

      {/* Drawer */}
      {shouldRender && (
        <div className="fixed inset-0 flex items-end z-modal">
          {/* Backdrop */}
          <div
            className={cn(
              "absolute inset-0 bg-inverse/50 transition-opacity duration-base",
              isAnimateIn ? "opacity-100" : "opacity-0",
            )}
            onClick={onClose}
          />

          {/* Drawer panel */}
          <div
            ref={drawerRef}
            className={cn(
              "relative w-full",
              "bg-surface",
              "border-t border-border",
              "rounded-t-lg",
              "shadow-md",
              "flex flex-col",
              "max-h-[80vh] sm:max-h-[85vh]",
            )}
            style={{
              transform: `translateY(${
                !isAnimateIn ? "100%" : isDragging ? `${currentY}px` : "0px"
              })`,
              transition: isDragging
                ? "none"
                : "transform duration-base ease-out",
            }}
            onMouseDown={(e) => handleStart(e.clientY)}
            onMouseMove={(e) => handleMove(e.clientY)}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={(e) => handleStart(e.touches[0].clientY)}
            onTouchMove={(e) => {
              e.preventDefault();
              handleMove(e.touches[0].clientY);
            }}
            onTouchEnd={handleEnd}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-4 pb-2 flex-shrink-0 cursor-grab active:cursor-grabbing">
              <div className="w-16 h-1.5 rounded-full bg-subtle" />
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-6 text-fg text-base leading-normal">
              {children}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Drawer;
