"use client";

import { useId, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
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
  className?: string;
}

export function Switch({
  switchText, label = switchText, checked, defaultChecked = false,
  disabled = false, id, onCheckedChange, onChange, pressAnimation = true,
  trackColor, trackOnColor, thumbColor, thumbOnColor,
  width = 48, height = 28, radius, speed = 50, stretch = 36,
  hoverScale = 1.035, colorDuration = 200, className,
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isOn = checked ?? internalChecked;
  const trackWidth = Math.max(width, height);

  function toggle() {
    const next = !isOn;
    if (checked === undefined) setInternalChecked(next);
    (onCheckedChange ?? onChange)?.(next);
  }

  const style = {
    width: trackWidth,
    height,
    "--switch-radius": radius === undefined ? "var(--radius-full)" : `${radius}px`,
    "--switch-travel": `${trackWidth - height}px`,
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
        aria-checked={isOn}
        aria-labelledby={label ? `${switchId}-label` : undefined}
        aria-label={label ? undefined : "Switch"}
        disabled={disabled}
        id={switchId}
        onClick={toggle}
        role="switch"
        type="button"
        data-squish={pressAnimation}
        className={cn(styles.track, "focus-ring-visible")}
        style={style}
      >
        <span className={styles.thumbPosition}><span className={styles.thumb} /></span>
      </button>
      {label && <label htmlFor={switchId} id={`${switchId}-label`} className="text-[var(--color-fg)] text-sm">{label}</label>}
    </div>
  );
}

export default Switch;
