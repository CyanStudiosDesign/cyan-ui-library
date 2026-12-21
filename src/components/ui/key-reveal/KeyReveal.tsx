"use client";

import { Tooltip } from "../tooltip";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { SplitText } from "../../text/split-text";
import styles from "./KeyReveal.module.css";

export type KeyRevealProps = {
  value?: string;
  label?: string;
  reveal?: "toggle" | "hold";
  visibleStart?: number;
  visibleEnd?: number;
  width?: CSSProperties["width"];
  radius?: CSSProperties["borderRadius"];
  copyable?: boolean;
  showIcon?: boolean;
  disabled?: boolean;
  hideAfter?: number;
  onCopy?: () => void;
  onCopyError?: (error: unknown) => void;
  className?: string;
};

export function KeyReveal({
  value = "rb_demo_9Vx2Lm74",
  reveal = "toggle",
  disabled = false,
  ...props
}: KeyRevealProps) {
  // Changing the value or interaction mode starts with a fresh, masked field.
  return (
    <KeyRevealField
      key={JSON.stringify([value, reveal, disabled])}
      {...props}
      value={value}
      reveal={reveal}
      disabled={disabled}
    />
  );
}

type FieldProps = KeyRevealProps & Required<Pick<KeyRevealProps, "value" | "reveal" | "disabled">>;
type Activation = { pointerId: number } | { key: string };
type CopyFeedback = { state: "copied" | "failed" };

function KeyRevealField({
  value,
  label = "API key",
  reveal,
  visibleStart = 3,
  visibleEnd = 4,
  width = "22rem",
  radius,
  copyable = true,
  showIcon = true,
  disabled,
  hideAfter = 5000,
  onCopy,
  onCopyError,
  className,
}: FieldProps) {
  const valueId = useId();
  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState<CopyFeedback>();
  const activation = useRef<Activation>(null);
  const copyRequest = useRef<AbortController>(null);
  const locked = disabled || value.length === 0;
  const characters = Array.from(value);
  const start = visibleCount(visibleStart, characters.length - 1);
  const end = visibleCount(visibleEnd, characters.length - start - 1);
  const middleEnd = characters.length - end;
  const middle = characters.slice(start, middleEnd);

  const mask = useCallback(() => {
    activation.current = null;
    setRevealed(false);
  }, []);

  useEffect(() => {
    if (!revealed) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") mask();
    };
    const handleVisibility = () => {
      if (document.hidden) mask();
    };
    const timeout = hideAfter > 0 && Number.isFinite(hideAfter)
      ? window.setTimeout(mask, hideAfter)
      : undefined;

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("blur", mask);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("blur", mask);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [hideAfter, mask, revealed]);

  useEffect(() => () => copyRequest.current?.abort(), []);

  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(undefined), 1800);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function copyValue() {
    copyRequest.current?.abort();
    const request = new AbortController();
    copyRequest.current = request;
    setFeedback(undefined);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable.");
      }
      await navigator.clipboard.writeText(value);
    } catch (error) {
      if (!request.signal.aborted) {
        setFeedback({ state: "failed" });
        onCopyError?.(error);
      }
      return;
    }

    if (!request.signal.aborted) {
      setFeedback({ state: "copied" });
      onCopy?.();
    }
  }

  function releasePointer(pointerId: number) {
    const current = activation.current;
    if (current && "pointerId" in current && current.pointerId === pointerId) mask();
  }

  const revealLabel = reveal === "toggle"
    ? `Show ${label}`
    : revealed ? `Hide ${label}` : `Hold to show ${label}`;

  return (
    <div
      role="group"
      aria-label={label}
      className={className ? `${styles.root} ${className}` : styles.root}
      style={{ width, borderRadius: radius }}
      data-revealed={revealed}
      data-disabled={locked}
    >
      {showIcon && <span className={styles.key}><Icon name="key" /></span>}
      <span id={valueId} className={styles.value} aria-live="polite" aria-atomic="true">
        {value ? (
          <>
            <span aria-hidden="true" className={styles.slots}>
              {characters.slice(0, start).map((character, index) => (
                <span key={index}>{character}</span>
              ))}
              <SplitText
                key={revealed ? "revealed" : "masked"}
                text={revealed ? middle.join("") : "•".repeat(middle.length)}
                splitType="chars"
                characterLayout="flat"
                trigger="immediate"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, staggerChildren: 0.2 / middle.length }}
              />
              {characters.slice(middleEnd).map((character, index) => (
                <span key={middleEnd + index}>{character}</span>
              ))}
            </span>
            <span className={styles.srOnly}>{revealed ? value : `${label} is hidden`}</span>
          </>
        ) : <span className={styles.empty}>No value</span>}
      </span>

      <div className={styles.actions}>
        <Tooltip tooltipText={reveal === "toggle" && revealed ? `Hide ${label}` : revealLabel}>
          <button
            type="button"
            className={`${styles.button} ${styles.revealButton}`}
            disabled={locked}
            aria-controls={valueId}
            aria-label={revealLabel}
            aria-pressed={reveal === "toggle" ? revealed : undefined}
            onClick={(event) => {
              // Assistive technology can send an activation without a press/release pair.
              if (reveal === "toggle" || event.detail === 0) {
                if (revealed) mask();
                else setRevealed(true);
              }
            }}
            onPointerDown={(event) => {
              if (reveal !== "hold" || event.button !== 0 || !event.isPrimary || activation.current) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              activation.current = { pointerId: event.pointerId };
              setRevealed(true);
            }}
            onPointerUp={(event) => releasePointer(event.pointerId)}
            onPointerCancel={(event) => releasePointer(event.pointerId)}
            onLostPointerCapture={(event) => releasePointer(event.pointerId)}
            onKeyDown={(event) => {
              if (reveal !== "hold" || (event.key !== " " && event.key !== "Enter")) return;
              event.preventDefault();
              if (event.repeat || activation.current) return;
              activation.current = { key: event.key };
              setRevealed(true);
            }}
            onKeyUp={(event) => {
              if (reveal !== "hold" || (event.key !== " " && event.key !== "Enter")) return;
              event.preventDefault();
              const current = activation.current;
              if (current && "key" in current && current.key === event.key) mask();
            }}
            onBlur={reveal === "hold" ? mask : undefined}
          >
            <span className={styles.eyeIcons}>
              <Icon name="eye" />
              <Icon name="hidden" />
            </span>
          </button>
        </Tooltip>

        {copyable && (
          <Tooltip tooltipText={feedback?.state === "copied" ? "Copied" : feedback?.state === "failed" ? "Copy failed" : `Copy ${label}`}>
            <button
              type="button"
              className={styles.button}
              data-copy={feedback?.state}
              disabled={locked}
              aria-label={`Copy ${label}`}
              onClick={copyValue}
            >
              <Icon name={feedback?.state === "copied" ? "check" : feedback?.state === "failed" ? "error" : "copy"} />
            </button>
          </Tooltip>
        )}
      </div>

      <span role="status" className={styles.srOnly}>
        {feedback?.state === "copied" ? `${label} copied` : feedback?.state === "failed" ? `Could not copy ${label}` : ""}
      </span>
    </div>
  );
}

function visibleCount(amount: number, max: number) {
  return Number.isFinite(amount)
    ? Math.min(Math.max(0, Math.trunc(amount)), Math.max(0, max))
    : 0;
}

const iconPaths = {
  key: "M16 10a4 4 0 1 0-3.8-5.2 4 4 0 0 0 .2 2.8L5 15v4h4v-3h3v-3l2.2-2.2A4 4 0 0 0 16 10Zm1-4h.01",
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm10 2.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  hidden: "m3 3 18 18M10 6.2c.6-.1 1.3-.2 2-.2 6.5 0 10 6 10 6a16 16 0 0 1-3 3.2M6.4 7.6C3.6 9.3 2 12 2 12s3.5 6 10 6c1.5 0 2.9-.3 4.1-.9",
  copy: "M8 8h11v12H8zM5 16H4V4h11v1",
  check: "m5 12 4 4L19 6",
  error: "M12 8v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
};

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={iconPaths[name]} />
    </svg>
  );
}
