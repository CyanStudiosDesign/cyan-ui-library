"use client";

import React, { useState, useId } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { useComponentSound, type SoundProfile } from "@/lib/sound-engine";
import styles from "./Checkbox.module.css";

export interface CheckboxProps extends Omit<React.ComponentPropsWithoutRef<"button">, "onChange"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  color?: string;
  fillColor?: string;
  checkColor?: string;
  boxSize?: number;
  boxRadius?: number;
  fontSize?: number;
  bounce?: number;
  strikeLag?: number;
  doneOpacity?: number;
  strike?: "left" | "right" | "center" | "none";
  sound?: SoundProfile;
  volume?: number;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  {
    className, checked: controlledChecked, defaultChecked = false, onChange, disabled = false,
    label, color, fillColor, checkColor, boxSize, boxRadius, fontSize, bounce = 0.2,
    strikeLag = 0.12, doneOpacity = 0.55, strike = "none", sound = "hush", volume = 0.2, id: suppliedId, onClick, style, ...props
  },
  ref,
) {
  const generatedId = useId();
  const id = suppliedId ?? generatedId;
  const [localChecked, setLocalChecked] = useState(defaultChecked);
  const checked = controlledChecked ?? localChecked;
  const { select } = useComponentSound({ sound, volume });
  const vars = {
    "--check-color": color,
    "--check-fill": fillColor,
    "--check-mark": checkColor,
    "--check-size": boxSize === undefined ? undefined : `${boxSize}px`,
    "--check-radius": boxRadius === undefined ? undefined : `${boxRadius}px`,
    "--check-bounce": 1 + Math.max(0, bounce) * 2,
    "--check-strike-lag": `${strikeLag}s`,
    "--check-done-opacity": doneOpacity,
  } as React.CSSProperties;

  const button = (
    <button
      {...props}
      ref={ref}
      id={id}
      type="button"
      role="checkbox"
      aria-checked={checked}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const nextChecked = !checked;
        if (controlledChecked === undefined) setLocalChecked(nextChecked);
        select(nextChecked);
        onChange?.(nextChecked);
      }}
      className={cn(styles.box, "focus-ring-visible", className)}
      style={{ ...vars, ...style }}
    >
      <Check aria-hidden="true" className={styles.mark} />
    </button>
  );

  if (!label) return button;

  return (
    <span className={styles.field} data-checked={checked} data-disabled={disabled} style={vars}>
      {button}
      <label htmlFor={id} className={styles.label} data-strike={strike} style={{ fontSize }}>{label}</label>
    </span>
  );
});
