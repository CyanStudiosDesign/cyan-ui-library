"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Pipette } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ColorPickerProps {
  /** Controlled hex color value (e.g. "#38bdf8"). */
  value?: string;
  /** Initial hex color for uncontrolled usage. */
  defaultValue?: string;
  /** Called whenever the selected hex color changes. */
  onChange?: (color: string) => void;
  /** Optional label displayed above the trigger or inline panel. */
  label?: string;
  /** Render as a trigger button with a floating popover, or directly inline. */
  variant?: "popover" | "inline";
  /** Preset color swatches shown below the hex input. */
  swatches?: string[];
  /** Whether to show preset swatches. */
  showSwatches?: boolean;
  /** Whether to show the editable hex input row. */
  showHexInput?: boolean;
  /** Compact or standard sizing for the trigger button. */
  size?: "sm" | "md";
  /** Disable interaction. */
  disabled?: boolean;
  /** Optional id for the trigger / control. */
  id?: string;
  className?: string;
}

export const DEFAULT_COLOR_SWATCHES = [
  "#09090b",
  "#ffffff",
  "#38bdf8",
  "#06b6d4",
  "#6366f1",
  "#a855f7",
  "#ec4899",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#14b8a6",
];

interface HsvColor {
  h: number;
  s: number;
  v: number;
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function normalizeHex(raw: string, fallback = "#38bdf8"): string {
  const cleaned = raw.trim().replace(/^#/, "");
  if (/^[\da-f]{6}$/i.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  if (/^[\da-f]{3}$/i.test(cleaned)) {
    const [r, g, b] = cleaned.split("");
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

function hexToRgb(hex: string): [number, number, number] {
  const normalized = normalizeHex(hex, "#38bdf8").slice(1);
  const int = parseInt(normalized, 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsv(r: number, g: number, b: number): HsvColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;

  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
  }
  const s = max === 0 ? 0 : (d / max) * 100;
  const v = max * 100;
  return { h, s, v };
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const sn = clamp(s, 0, 100) / 100;
  const vn = clamp(v, 0, 100) / 100;
  const hn = ((h % 360) + 360) % 360;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = vn - c;

  let r = 0;
  let g = 0;
  let b = 0;
  if (hn < 60) [r, g, b] = [c, x, 0];
  else if (hn < 120) [r, g, b] = [x, c, 0];
  else if (hn < 180) [r, g, b] = [0, c, x];
  else if (hn < 240) [r, g, b] = [0, x, c];
  else if (hn < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

function hexToHsv(hex: string): HsvColor {
  const [r, g, b] = hexToRgb(hex);
  return rgbToHsv(r, g, b);
}

function hsvToHex(h: number, s: number, v: number): string {
  const [r, g, b] = hsvToRgb(h, s, v);
  return rgbToHex(r, g, b);
}

export function ColorPicker({
  value,
  defaultValue = "#38bdf8",
  onChange,
  label,
  variant = "popover",
  swatches = DEFAULT_COLOR_SWATCHES,
  showSwatches = true,
  showHexInput = true,
  size = "md",
  disabled = false,
  id,
  className,
}: ColorPickerProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  const isControlled = value !== undefined;
  const [internalHex, setInternalHex] = useState(() => normalizeHex(defaultValue));
  const currentHex = normalizeHex(isControlled ? value : internalHex);

  const [hsv, setHsv] = useState<HsvColor>(() => hexToHsv(currentHex));
  const [hexDraft, setHexDraft] = useState(currentHex);
  const [open, setOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHexDraft(currentHex);
    setHsv((prev) => {
      const next = hexToHsv(currentHex);
      // Preserve hue when saturation or value hits 0 so dragging from black/white stays on the chosen hue
      return {
        h: next.s === 0 || next.v === 0 ? prev.h : next.h,
        s: next.s,
        v: next.v,
      };
    });
  }, [currentHex]);

  const commitHex = useCallback(
    (nextHex: string) => {
      const normalized = normalizeHex(nextHex, currentHex);
      if (!isControlled) setInternalHex(normalized);
      setHexDraft(normalized);
      onChange?.(normalized);
    },
    [currentHex, isControlled, onChange],
  );

  const commitHsv = useCallback(
    (next: HsvColor) => {
      setHsv(next);
      const nextHex = hsvToHex(next.h, next.s, next.v);
      if (!isControlled) setInternalHex(nextHex);
      setHexDraft(nextHex);
      onChange?.(nextHex);
    },
    [isControlled, onChange],
  );

  useEffect(() => {
    if (variant !== "popover" || !open) return undefined;
    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, variant]);

  const updateFromAreaPointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = areaRef.current;
      if (!el || disabled) return;
      const rect = el.getBoundingClientRect();
      const s = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
      const v = clamp((1 - (clientY - rect.top) / rect.height) * 100, 0, 100);
      commitHsv({ h: hsv.h, s, v });
    },
    [commitHsv, disabled, hsv.h],
  );

  const updateFromHuePointer = useCallback(
    (clientX: number) => {
      const el = hueRef.current;
      if (!el || disabled) return;
      const rect = el.getBoundingClientRect();
      const h = clamp(((clientX - rect.left) / rect.width) * 360, 0, 360);
      commitHsv({ h: h === 360 ? 0 : h, s: hsv.s, v: hsv.v });
    },
    [commitHsv, disabled, hsv.s, hsv.v],
  );

  const startDrag = useCallback(
    (
      e: React.PointerEvent<HTMLDivElement>,
      onMove: (clientX: number, clientY: number) => void,
    ) => {
      if (disabled || e.button > 0) return;
      e.preventDefault();
      onMove(e.clientX, e.clientY);
      const move = (ev: PointerEvent) => onMove(ev.clientX, ev.clientY);
      const up = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);
    },
    [disabled],
  );

  const handleEyeDropper = async () => {
    if (disabled || typeof window === "undefined") return;
    const EyeDropperCtor = (
      window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }
    ).EyeDropper;
    if (!EyeDropperCtor) return;
    try {
      const result = await new EyeDropperCtor().open();
      if (result?.sRGBHex) commitHex(result.sRGBHex);
    } catch {
      // User cancelled eyedropper
    }
  };

  const supportsEyeDropper =
    typeof window !== "undefined" && "EyeDropper" in window;

  const hueColor = useMemo(() => `hsl(${Math.round(hsv.h)}, 100%, 50%)`, [hsv.h]);

  const panel = (
    <div
      className={cn(
        "w-[252px] rounded-2xl border border-border bg-surface p-3 shadow-lg select-none",
        disabled && "pointer-events-none opacity-60",
      )}
    >
      {/* 2D Saturation & Brightness Area */}
      <div
        ref={areaRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label="Color saturation and brightness"
        aria-valuetext={currentHex}
        onPointerDown={(e) => startDrag(e, updateFromAreaPointer)}
        onKeyDown={(e) => {
          if (disabled) return;
          const step = e.shiftKey ? 10 : 2;
          let { s, v } = hsv;
          if (e.key === "ArrowRight") s += step;
          else if (e.key === "ArrowLeft") s -= step;
          else if (e.key === "ArrowUp") v += step;
          else if (e.key === "ArrowDown") v -= step;
          else return;
          e.preventDefault();
          commitHsv({ h: hsv.h, s: clamp(s, 0, 100), v: clamp(v, 0, 100) });
        }}
        className="relative h-36 w-full cursor-crosshair touch-none overflow-hidden rounded-xl border border-border/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        style={{ backgroundColor: hueColor }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(to right, #ffffff, transparent)" }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(to top, #000000, transparent)" }}
        />
        <span
          className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.45)]"
          style={{
            left: `${hsv.s}%`,
            top: `${100 - hsv.v}%`,
            backgroundColor: currentHex,
          }}
        />
      </div>

      {/* Hue Slider */}
      <div className="mt-3 flex items-center gap-2">
        <div
          ref={hueRef}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-label="Hue"
          aria-valuemin={0}
          aria-valuemax={360}
          aria-valuenow={Math.round(hsv.h)}
          onPointerDown={(e) => startDrag(e, (x) => updateFromHuePointer(x))}
          onKeyDown={(e) => {
            if (disabled) return;
            const step = e.shiftKey ? 15 : 3;
            let h = hsv.h;
            if (e.key === "ArrowRight" || e.key === "ArrowUp") h = (h + step) % 360;
            else if (e.key === "ArrowLeft" || e.key === "ArrowDown") h = (h - step + 360) % 360;
            else return;
            e.preventDefault();
            commitHsv({ h, s: hsv.s, v: hsv.v });
          }}
          className="relative h-3 flex-1 cursor-pointer touch-none rounded-full border border-border/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          style={{
            background:
              "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
          }}
        >
          <span
            className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.45)]"
            style={{
              left: `${(hsv.h / 360) * 100}%`,
              backgroundColor: hueColor,
            }}
          />
        </div>

        {supportsEyeDropper && (
          <button
            type="button"
            onClick={handleEyeDropper}
            disabled={disabled}
            aria-label="Pick color from screen"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-canvas text-fg-muted transition-colors hover:bg-subtle hover:text-fg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Pipette className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Hex Input */}
      {showHexInput && (
        <div className="mt-3 flex items-center gap-2">
          <span
            className="h-7 w-7 shrink-0 rounded-lg border border-border shadow-inner"
            style={{ backgroundColor: currentHex }}
            aria-hidden="true"
          />
          <div className="relative flex-1">
            <input
              type="text"
              value={hexDraft}
              disabled={disabled}
              aria-label="Hex color value"
              onChange={(e) => {
                const next = e.currentTarget.value;
                setHexDraft(next);
                if (/^#?[\da-f]{6}$/i.test(next.trim())) {
                  commitHex(next);
                }
              }}
              onBlur={() => commitHex(hexDraft)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  commitHex(hexDraft);
                }
              }}
              maxLength={7}
              spellCheck={false}
              className="h-7 w-full rounded-lg border border-border bg-canvas px-2 font-mono text-xs text-fg uppercase transition-colors focus-visible:border-fg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            />
          </div>
        </div>
      )}

      {/* Swatches */}
      {showSwatches && swatches.length > 0 && (
        <div className="mt-3 border-t border-border pt-2.5">
          <div className="grid grid-cols-6 gap-1.5">
            {swatches.map((swatch) => {
              const normalized = normalizeHex(swatch, swatch);
              const selected = normalized === currentHex;
              return (
                <button
                  key={swatch}
                  type="button"
                  disabled={disabled}
                  onClick={() => commitHex(normalized)}
                  aria-label={`Select color ${normalized}`}
                  aria-pressed={selected}
                  className={cn(
                    "h-6 w-full rounded-lg border border-border/70 transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    selected && "ring-2 ring-fg ring-offset-2 ring-offset-surface",
                  )}
                  style={{ backgroundColor: normalized }}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  if (variant === "inline") {
    return (
      <div ref={rootRef} id={controlId} className={cn("inline-flex flex-col gap-1.5", className)}>
        {label && (
          <span className="text-xs font-medium text-fg-muted">{label}</span>
        )}
        {panel}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={cn("relative inline-flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={controlId} className="text-xs font-medium text-fg-muted">
          {label}
        </label>
      )}
      <button
        id={controlId}
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "inline-flex items-center gap-2 rounded-xl border border-border bg-canvas text-left transition-colors hover:bg-subtle focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          size === "sm" ? "h-8 px-2 text-xs" : "h-9 px-2.5 text-xs",
        )}
      >
        <span
          className={cn(
            "shrink-0 rounded-md border border-border/80 shadow-inner",
            size === "sm" ? "h-4 w-4" : "h-5 w-5",
          )}
          style={{ backgroundColor: currentHex }}
          aria-hidden="true"
        />
        <span className="font-mono text-xs text-fg uppercase">{currentHex}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={label ? `${label} color picker` : "Color picker"}
          className="absolute top-full left-0 z-50 mt-2"
        >
          {panel}
        </div>
      )}
    </div>
  );
}

export default ColorPicker;
