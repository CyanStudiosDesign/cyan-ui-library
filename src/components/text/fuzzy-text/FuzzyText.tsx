"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/motion/wavy";

export interface FuzzyTextProps {
  children: React.ReactNode;
  fontSize?: number | string;
  fontWeight?: number | string;
  fontFamily?: string;
  color?: string;
  enableHover?: boolean;
  baseIntensity?: number;
  hoverIntensity?: number;
  fuzzRange?: number;
  className?: string;
}

export function FuzzyText({
  children,
  fontSize = "clamp(2rem, 5vw, 4rem)",
  fontWeight = 800,
  fontFamily = "inherit",
  color,
  enableHover = true,
  baseIntensity = 0.16,
  hoverIntensity = 0.55,
  fuzzRange = 28,
  className,
}: FuzzyTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [themeTick, setThemeTick] = useState(0);

  useEffect(() => {
    const bump = () => setThemeTick((t) => t + 1);
    const observer = new MutationObserver(bump);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
    const scoped = canvasRef.current?.closest("[data-theme]");
    if (scoped && scoped !== document.documentElement) {
      observer.observe(scoped, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let isCancelled = false;
    let isHovered = false;

    const text =
      typeof children === "string"
        ? children
        : Array.isArray(children)
          ? children.join("")
          : String(children ?? "");

    const computedStyle = window.getComputedStyle(canvas);
    const resolvedFontFamily =
      fontFamily === "inherit" ? computedStyle.fontFamily || "sans-serif" : fontFamily;
    const resolvedColor = color || computedStyle.color || "#ffffff";

    let numericFontSize = 48;
    if (typeof fontSize === "number") {
      numericFontSize = fontSize;
    } else {
      const probe = document.createElement("span");
      probe.style.fontSize = fontSize;
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      document.body.appendChild(probe);
      numericFontSize = parseFloat(window.getComputedStyle(probe).fontSize) || 48;
      document.body.removeChild(probe);
    }

    const fontString = `${fontWeight} ${numericFontSize}px ${resolvedFontFamily}`;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    offCtx.font = fontString;
    const metrics = offCtx.measureText(text);
    const ascent = metrics.actualBoundingBoxAscent || numericFontSize * 0.85;
    const descent = metrics.actualBoundingBoxDescent || numericFontSize * 0.2;
    const textWidth = Math.ceil(metrics.width);
    const textHeight = Math.ceil(ascent + descent);

    const horizontalMargin = Math.max(24, fuzzRange + 12);
    const verticalMargin = 8;

    offscreen.width = Math.max(1, textWidth + 16);
    offscreen.height = Math.max(1, textHeight + verticalMargin * 2);

    offCtx.font = fontString;
    offCtx.fillStyle = resolvedColor;
    offCtx.textBaseline = "alphabetic";
    offCtx.fillText(text, 8, ascent + verticalMargin);

    canvas.width = offscreen.width + horizontalMargin * 2;
    canvas.height = offscreen.height;

    const render = () => {
      if (isCancelled) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const intensity = reduced
        ? 0
        : isHovered && enableHover
          ? hoverIntensity
          : baseIntensity;

      for (let y = 0; y < offscreen.height; y++) {
        const dx = Math.floor(intensity * (Math.random() - 0.5) * fuzzRange);
        ctx.drawImage(
          offscreen,
          0,
          y,
          offscreen.width,
          1,
          horizontalMargin + dx,
          y,
          offscreen.width,
          1,
        );
      }

      if (!reduced) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const onEnter = () => {
      if (enableHover) isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
    };

    canvas.addEventListener("mouseenter", onEnter);
    canvas.addEventListener("mouseleave", onLeave);
    render();

    return () => {
      isCancelled = true;
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mouseenter", onEnter);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [
    children,
    fontSize,
    fontWeight,
    fontFamily,
    color,
    enableHover,
    baseIntensity,
    hoverIntensity,
    fuzzRange,
    reduced,
    themeTick,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={typeof children === "string" ? children : undefined}
      className={cn("block max-w-full text-fg", className)}
    />
  );
}

export default FuzzyText;
