"use client";

import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/cn";
import { useComponentSound, type SoundProfile } from "@/lib/sound-engine";
import styles from "./Switch.module.css";

export interface SwitchProps {
  switchText?: string;
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  id?: string;
  onCheckedChange?: (checked: boolean) => void;
  onChange?: (checked: boolean) => void;
  pressAnimation?: boolean;
  trackColor?: string;
  trackOnColor?: string;
  thumbColor?: string;
  thumbOnColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  speed?: number;
  stretch?: number;
  hoverScale?: number;
  colorDuration?: number;
  sound?: SoundProfile;
  volume?: number;
  className?: string;
}

export function Switch({
  switchText, label = switchText, checked, defaultChecked = false,
  disabled = false, id, onCheckedChange, onChange, pressAnimation = true,
  trackColor, trackOnColor, thumbColor, thumbOnColor,
  width = 48, height = 28, radius, speed = 50, stretch = 36,
  hoverScale = 1.035, colorDuration = 200, sound = "hush", volume = 0.2, className,
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isOn = checked ?? internalChecked;
  const trackWidth = Math.max(width, height);
  const travel = Math.max(0, trackWidth - height);

  const [dragProgress, setDragProgress] = useState<number | null>(null);
  const [thumbSquish, setThumbSquish] = useState<{ sx: number; sy: number }>({
    sx: 1,
    sy: 1,
  });

  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    lastX: number;
    lastTime: number;
    vx: number;
    baseProgress: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const pulseTimerRef = useRef<number | null>(null);

  const { toggle: playToggle } = useComponentSound({ sound, volume });

  function commitValue(next: boolean) {
    if (next === isOn) return;
    if (checked === undefined) setInternalChecked(next);
    playToggle(next);
    (onCheckedChange ?? onChange)?.(next);
  }

  function triggerTravelSquish() {
    if (!pressAnimation) return;
    if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
    const maxStretch = Math.min(0.45, Math.max(0.15, stretch / 100));
    const sx = 1 + maxStretch;
    const sy = 1 / Math.sqrt(sx);
    setThumbSquish({ sx, sy });
    pulseTimerRef.current = window.setTimeout(() => {
      setThumbSquish({ sx: 1, sy: 1 });
    }, Math.max(80, Math.round((440 - speed * 3) * 0.45)));
  }

  function toggle() {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    triggerTravelSquish();
    commitValue(!isOn);
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (disabled || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const now = performance.now();
    const base = isOn ? 1 : 0;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: now,
      vx: 0,
      baseProgress: base,
      moved: false,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) > 3) {
      drag.moved = true;
    }
    if (!drag.moved) return;

    const now = performance.now();
    const dt = Math.max(8, now - drag.lastTime);
    const instantVx = (event.clientX - drag.lastX) / dt;
    drag.vx = drag.vx * 0.45 + instantVx * 0.55;
    drag.lastX = event.clientX;
    drag.lastTime = now;

    const nextProgress =
      travel > 0
        ? Math.min(1, Math.max(0, drag.baseProgress + dx / travel))
        : drag.baseProgress;
    setDragProgress(nextProgress);

    if (pressAnimation) {
      const speedMag = Math.abs(drag.vx);
      const maxStretch = Math.min(0.48, Math.max(0.2, stretch / 100));
      const sx = 1 + Math.min(maxStretch, speedMag * 0.28);
      const sy = 1 / Math.sqrt(sx);
      setThumbSquish({ sx, sy });
    }
  }

  function endDrag(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (drag.moved && !cancelled) {
      suppressClickRef.current = true;
      const currentProgress =
        travel > 0
          ? Math.min(
              1,
              Math.max(
                0,
                drag.baseProgress + (event.clientX - drag.startX) / travel,
              ),
            )
          : drag.baseProgress;

      const nextChecked =
        Math.abs(drag.vx) > 0.35 ? drag.vx > 0 : currentProgress >= 0.5;
      commitValue(nextChecked);
    }

    setDragProgress(null);
    setThumbSquish({ sx: 1, sy: 1 });
  }

  const effectiveOn =
    dragProgress !== null ? dragProgress >= 0.5 : isOn;

  const style = {
    width: trackWidth,
    height,
    "--switch-radius": radius === undefined ? "var(--radius-full)" : `${radius}px`,
    "--switch-travel": `${travel}px`,
    "--switch-speed": `${Math.max(80, 440 - speed * 3)}ms`,
    "--switch-stretch": 1 + Math.max(0, stretch) / 100,
    "--switch-hover": hoverScale,
    "--switch-color-duration": `${colorDuration}ms`,
    "--switch-off": trackColor,
    "--switch-on": trackOnColor,
    "--switch-thumb-off": thumbColor,
    "--switch-thumb-on": thumbOnColor,
  } as CSSProperties;

  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      <button
        aria-checked={effectiveOn}
        aria-labelledby={label ? `${switchId}-label` : undefined}
        aria-label={label ? undefined : "Switch"}
        disabled={disabled}
        id={switchId}
        onClick={toggle}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => endDrag(e, false)}
        onPointerCancel={(e) => endDrag(e, true)}
        role="switch"
        type="button"
        data-squish={pressAnimation}
        data-dragging={dragProgress !== null}
        className={cn(styles.track, "focus-ring-visible touch-none select-none")}
        style={style}
      >
        <span
          className={styles.thumbPosition}
          style={
            dragProgress !== null
              ? { transform: `translateX(${dragProgress * travel}px)` }
              : undefined
          }
        >
          <span
            className={styles.thumb}
            style={{ scale: `${thumbSquish.sx} ${thumbSquish.sy}` }}
          />
        </span>
      </button>
      {label && <label htmlFor={switchId} id={`${switchId}-label`} className="text-[var(--color-fg)] text-sm">{label}</label>}
    </div>
  );
}

export default Switch;
