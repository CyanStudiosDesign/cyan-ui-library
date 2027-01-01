"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SmilePlus } from "lucide-react";
import { VoicePill } from "@/components/kit/voice-pill/VoicePill";
import styles from "@/components/kit/chat-message/Reactions.module.css";
import { cn } from "@/lib/cn";
import { useComponentSound, type SoundProfile } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export type ChatSender = "user" | "peer" | "assistant";

export const REACTION_SETS: Record<string, { e: string; label: string }[]> = {
  Work: [
    { e: "👍", label: "Nice" },
    { e: "🎉", label: "Celebrate" },
    { e: "👀", label: "Looking" },
    { e: "✅", label: "Done" },
    { e: "🚀", label: "Ship it" },
    { e: "🔥", label: "Fire" },
  ],
  Classic: [
    { e: "👍", label: "Like" },
    { e: "❤️", label: "Love" },
    { e: "😂", label: "Haha" },
    { e: "😮", label: "Wow" },
    { e: "😢", label: "Sad" },
    { e: "🙏", label: "Thanks" },
  ],
  Hearts: [
    { e: "❤️", label: "Red" },
    { e: "🧡", label: "Orange" },
    { e: "💛", label: "Yellow" },
    { e: "💚", label: "Green" },
    { e: "💙", label: "Blue" },
    { e: "💜", label: "Purple" },
  ],
};

export interface ReactionChip {
  e: string;
  n: number;
  mine?: boolean;
}

type InternalChip = { e: string; n: number; mine: boolean; landing: boolean };
type Flight = { e: string; fx: number; fy: number; tx: number; ty: number };

const EMO = 34;

const KIND: Record<string, string> = {
  "🚀": "launch",
  "🔥": "flicker",
  "🎉": "confetti",
  "👀": "glance",
  "✅": "tick",
  "👍": "nod",
  "😂": "laugh",
  "😮": "wow",
  "😢": "droop",
  "🙏": "bow",
  "❤️": "beat",
  "🧡": "beat",
  "💛": "beat",
  "💚": "beat",
  "💙": "beat",
  "💜": "beat",
};

function Emo({ e, play }: { e: string; play: boolean }) {
  const k = KIND[e] ?? "nod";
  return (
    <i className={styles.rxnP} data-k={k} data-play={play || undefined}>
      {e}
      {play && k === "confetti" && (
        <span className={styles.rxnBits} aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((a, i) => (
            <b
              key={a}
              style={
                {
                  "--a": `${a + 15}deg`,
                  "--c": ["#f5a524", "#e5484d", "#2f6bff", "#12a150", "#a855f7", "#f5a524"][i],
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      )}
    </i>
  );
}

function Count({ n }: { n: number }) {
  const s = String(Math.max(0, n));
  return (
    <span className={styles.rxnCount} aria-label={s}>
      {s.split("").map((d, i) => (
        <span key={s.length - i} className={styles.rxnCol}>
          <span
            className={styles.rxnStrip}
            style={{ transform: `translateY(${-Number(d) * 1.4}em)` }}
          >
            {"0123456789".split("").map((x) => (
              <span key={x}>{x}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

function normalizeInitialReactions(
  initial?: Array<string | ReactionChip>,
): InternalChip[] {
  if (!initial || initial.length === 0) return [];
  return initial.map((item) =>
    typeof item === "string"
      ? { e: item, n: 1, mine: false, landing: false }
      : { e: item.e, n: Math.max(1, item.n), mine: Boolean(item.mine), landing: false },
  );
}

export function ChatThread({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("flex w-full flex-col gap-3.5", className)}>{children}</div>;
}

export interface ChatMessageProps {
  from: ChatSender;
  children: React.ReactNode;
  className?: string;
}

export function ChatMessage({ from, children, className }: ChatMessageProps) {
  const isOutgoing = from === "user";
  return (
    <div
      className={cn(
        "flex w-full items-start gap-2.5",
        isOutgoing ? "justify-end" : "justify-start",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ChatMessageAvatar({
  src,
  name,
  color = "#71717a",
  online = false,
  className,
}: {
  src?: string;
  name: string;
  color?: string;
  online?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative mt-0.5 h-7 w-7 shrink-0", className)}>
      {src ? (
        <img src={src} alt={name} className="h-7 w-7 rounded-full object-cover" />
      ) : (
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold text-white"
          style={{ backgroundColor: color }}
        >
          {name.slice(0, 2).toUpperCase()}
        </span>
      )}
      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-canvas bg-emerald-500" />
      )}
    </div>
  );
}

export interface ChatBubbleProps {
  from?: ChatSender;
  tail?: boolean;
  /** Border radius in px. */
  roundness?: number;
  /** Optional hex background color. */
  color?: string;
  /** Enable morphing emoji reaction picker and chips. */
  reactable?: boolean;
  /** Emoji set for the reaction picker ("Work" | "Classic" | "Hearts"). */
  reactionSet?: "Work" | "Classic" | "Hearts" | string;
  /** Hover magnification strength (0..100) in the reaction picker. */
  magnify?: number;
  /** Initial reactions displayed below the bubble. */
  initialReactions?: Array<string | ReactionChip>;
  /** Sound character preset. */
  sound?: SoundProfile;
  /** Volume multiplier (0..1). */
  volume?: number;
  children: React.ReactNode;
  className?: string;
}

export function ChatBubble({
  from = "peer",
  tail = true,
  roundness = 22,
  color,
  reactable = true,
  reactionSet = "Work",
  magnify = 50,
  initialReactions,
  sound = "hush",
  volume = 0.2,
  children,
  className,
}: ChatBubbleProps) {
  const isOutgoing = from === "user";
  const reduced = useReducedMotion();
  const emo = REACTION_SETS[reactionSet] ?? REACTION_SETS.Work;

  const [chips, setChips] = useState<InternalChip[]>(() =>
    normalizeInitialReactions(initialReactions),
  );
  const [open, setOpen] = useState(false);
  const [hx, setHx] = useState<number | null>(null);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [landed, setLanded] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const [restSize, setRestSize] = useState<{ w: number; h: number } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef<{ e: string; fx: number; fy: number } | null>(null);
  const shutRef = useRef(0);
  const closeTimerRef = useRef(0);
  const holdRef = useRef<{ t: number; sliding: boolean; touch: boolean }>({
    t: 0,
    sliding: false,
    touch: false,
  });

  const { play, select } = useComponentSound({ sound, volume });

  useEffect(() => () => {
    clearTimeout(shutRef.current);
    clearTimeout(closeTimerRef.current);
  }, []);

  const show = () => {
    if (!reactable) return;
    clearTimeout(shutRef.current);
    clearTimeout(closeTimerRef.current);
    if (!open) {
      if (morphRef.current) {
        const rect = morphRef.current.getBoundingClientRect();
        setRestSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
      setClosing(false);
      play("open");
      setOpen(true);
    }
  };

  const hide = (ms = 0) => {
    clearTimeout(shutRef.current);
    shutRef.current = window.setTimeout(() => {
      setClosing(true);
      setOpen(false);
      setHx(null);
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = window.setTimeout(() => {
        setClosing(false);
      }, 270);
    }, ms);
  };

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      const wrap = rootRef.current?.querySelector(`.${styles.rxnAddWrap}`);
      const msg = rootRef.current?.querySelector(`.${styles.rxnMorph}`);
      const n = e.target as Node;
      if (wrap && !wrap.contains(n) && !msg?.contains(n)) hide();
    };
    document.addEventListener("pointerdown", away, true);
    return () => document.removeEventListener("pointerdown", away, true);
  }, [open]);

  const along = (clientX: number) => {
    const p = pillRef.current;
    if (!p) return null;
    const b = p.getBoundingClientRect();
    const k = b.width / p.offsetWidth || 1;
    const x = (clientX - b.left) / k;
    return x < 0 || x > p.offsetWidth ? null : x;
  };

  const local = (r: DOMRect) => {
    const b = rootRef.current!.getBoundingClientRect();
    const k = b.width / rootRef.current!.offsetWidth || 1;
    return {
      x: (r.left + r.width / 2 - b.left) / k,
      y: (r.top + r.height / 2 - b.top) / k,
    };
  };

  const pick = (e: string, fromEl: HTMLElement) => {
    const at = local(fromEl.getBoundingClientRect());
    hide(0);
    const had = chips.find((c) => c.e === e);
    if (had?.mine) return;
    select(true);
    pendingRef.current = { e, fx: at.x, fy: at.y };
    setChips((l) =>
      had
        ? l.map((c) =>
            c.e === e ? { ...c, n: c.n + 1, mine: true, landing: !reduced } : c,
          )
        : [...l, { e, n: 1, mine: true, landing: !reduced }],
    );
  };

  useLayoutEffect(() => {
    const p = pendingRef.current;
    if (!p || reduced) {
      pendingRef.current = null;
      return;
    }
    const el = rootRef.current?.querySelector<HTMLElement>(
      `[data-emoji="${p.e}"] .${styles.rxnChipE}`,
    );
    if (!el) return;
    pendingRef.current = null;
    const to = local(el.getBoundingClientRect());
    setFlight({ e: p.e, fx: p.fx, fy: p.fy, tx: to.x, ty: to.y });
  }, [chips, reduced]);

  const land = () => {
    const f = flight;
    setFlight(null);
    if (!f) return;
    setChips((l) =>
      l.map((c) => (c.e === f.e ? { ...c, landing: false } : c)),
    );
    setLanded(f.e);
    window.setTimeout(() => setLanded((x) => (x === f.e ? null : x)), 700);
  };

  const pressChip = (e: string) => {
    const existing = chips.find((x) => x.e === e);
    select(!(existing?.mine ?? false));
    setChips((l) =>
      l
        .map((c) =>
          c.e !== e
            ? c
            : c.mine
              ? { ...c, n: c.n - 1, mine: false }
              : { ...c, n: c.n + 1, mine: true },
        )
        .filter((c) => c.n > 0),
    );
    if (existing && !existing.mine) {
      setLanded(e);
      window.setTimeout(() => setLanded((x) => (x === e ? null : x)), 700);
    }
  };

  const onAddDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const touch = e.pointerType === "touch" || e.pointerType === "pen";
    holdRef.current.touch = touch;
    if (!touch) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* scripted pointer */
    }
    clearTimeout(holdRef.current.t);
    holdRef.current.sliding = false;
    holdRef.current.t = window.setTimeout(() => {
      holdRef.current.sliding = true;
      show();
    }, 260);
  };

  const onAddMove = (e: React.PointerEvent) => {
    if (!holdRef.current.sliding) return;
    setHx(along(e.clientX));
  };

  const onAddUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!holdRef.current.touch) return;
    clearTimeout(holdRef.current.t);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* never captured */
    }
    if (holdRef.current.sliding) {
      holdRef.current.sliding = false;
      const x = along(e.clientX);
      const i = x === null ? -1 : Math.floor((x - 6) / EMO);
      const el =
        i >= 0
          ? pillRef.current?.querySelectorAll<HTMLElement>(`.${styles.rxnEmo}`)[i]
          : undefined;
      if (el && emo[i]) pick(emo[i].e, el);
      else hide();
      return;
    }
    if (open) hide();
    else show();
  };

  const on =
    hx === null
      ? -1
      : Math.max(0, Math.min(emo.length - 1, Math.floor((hx - 6) / EMO)));
  const swell = (i: number) =>
    i === on && !reduced ? 1 + (magnify / 100) * 0.34 : 1;

  const pickerWidth = EMO * emo.length + 12;

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative flex max-w-full flex-col gap-1.5 select-none",
        isOutgoing ? "items-end" : "items-start",
      )}
    >
      {/* Morphing message bubble */}
      <div
        ref={morphRef}
        style={{
          width: open
            ? `${pickerWidth}px`
            : closing && restSize
              ? `${restSize.w}px`
              : undefined,
          height: open
            ? "48px"
            : closing && restSize
              ? `${restSize.h}px`
              : undefined,
          borderRadius: open ? "24px" : `${roundness}px`,
          transition:
            "width 260ms cubic-bezier(0.22, 1.24, 0.36, 1), height 260ms cubic-bezier(0.22, 1.24, 0.36, 1), border-radius 240ms ease, background-color 200ms ease",
          ...(color ? { backgroundColor: color, color: "#ffffff" } : {}),
        }}
        className={cn(
          styles.rxnMorph,
          "w-fit max-w-full text-[13px] leading-snug break-words",
          !color &&
            (isOutgoing
              ? "!border-transparent !bg-primary !text-fg-inverse"
              : "!border-border/60 !bg-surface !text-fg"),
          className,
        )}
      >
        <div
          className={cn(
            "px-4 py-3 transition-all duration-150",
            (open || closing) &&
              "pointer-events-none absolute inset-0 opacity-0 blur-[4px] scale-95",
          )}
          aria-hidden={open || closing || undefined}
        >
          {children}
        </div>

        {open && (
          <div
            ref={pillRef}
            className={styles.rxnPill}
            role="menu"
            onPointerLeave={() => setHx(null)}
            onPointerMove={(e) => {
              const b = e.currentTarget.getBoundingClientRect();
              const k = b.width / e.currentTarget.offsetWidth || 1;
              setHx((e.clientX - b.left) / k);
            }}
          >
            {emo.map((m, i) => (
              <button
                key={m.e}
                type="button"
                role="menuitem"
                className={styles.rxnEmo}
                aria-label={m.label}
                style={
                  {
                    "--s": swell(i),
                    "--delay": `${20 + i * 18}ms`,
                  } as React.CSSProperties
                }
                onClick={(e) => pick(m.e, e.currentTarget)}
              >
                <span>
                  <Emo e={m.e} play={i === on} />
                </span>
              </button>
            ))}
            {on >= 0 && (
              <span
                key="tip"
                className={styles.rxnTip}
                style={{ left: 6 + on * EMO + EMO / 2 }}
              >
                {emo[on].label}
              </span>
            )}
          </div>
        )}

        {tail && isOutgoing && !open && (
          <span
            aria-hidden="true"
            style={color ? { backgroundColor: color } : undefined}
            className={cn(
              "pointer-events-none absolute -bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full",
              !color && "bg-primary",
            )}
          />
        )}
      </div>

      {/* Reaction chips + Add reaction button */}
      {reactable && (
        <div
          className={cn(
            styles.rxnRow,
            isOutgoing ? "justify-end" : "justify-start",
          )}
        >
          {chips.map((c) => (
            <button
              key={c.e}
              type="button"
              className={styles.rxnChip}
              data-emoji={c.e}
              data-mine={c.mine || undefined}
              aria-pressed={c.mine}
              aria-label={`${c.e} ${c.n}`}
              onClick={() => pressChip(c.e)}
            >
              <span
                className={styles.rxnChipE}
                data-landing={c.landing || undefined}
              >
                <Emo e={c.e} play={landed === c.e} />
              </span>
              <Count n={c.landing ? c.n - 1 : c.n} />
            </button>
          ))}
          <span className={styles.rxnAddWrap}>
            <button
              type="button"
              className={styles.rxnAdd}
              aria-label="Add a reaction"
              aria-expanded={open}
              onPointerDown={onAddDown}
              onPointerMove={onAddMove}
              onPointerUp={onAddUp}
              onPointerCancel={onAddUp}
              onContextMenu={(e) => e.preventDefault()}
              onClick={() => {
                if (holdRef.current.touch) {
                  holdRef.current.touch = false;
                  return;
                }
                if (open) hide();
                else show();
              }}
            >
              <SmilePlus size={16} strokeWidth={2} />
            </button>
          </span>
        </div>
      )}

      {/* Flying arc reaction */}
      {flight && (
        <span
          className={styles.rxnFly}
          aria-hidden="true"
          style={
            {
              "--fx": `${flight.fx}px`,
              "--fy": `${flight.fy}px`,
              "--mx": `${(flight.fx + flight.tx) / 2}px`,
              "--my": `${Math.min(flight.fy, flight.ty) - 46}px`,
              "--tx": `${flight.tx}px`,
              "--ty": `${flight.ty}px`,
            } as React.CSSProperties
          }
          onAnimationEnd={land}
        >
          {flight.e}
        </span>
      )}
    </div>
  );
}

export function ChatMessageText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("text-[13px] leading-snug", className)}>{children}</p>;
}

export function ChatMessageTimestamp({
  children,
  from = "peer",
  hasAvatar = false,
  className,
}: {
  children: React.ReactNode;
  from?: ChatSender;
  hasAvatar?: boolean;
  className?: string;
}) {
  const isOutgoing = from === "user";
  return (
    <div
      className={cn(
        "mt-1 text-[10px] font-medium text-fg-subtle",
        isOutgoing ? "pr-1 text-right" : hasAvatar ? "pl-9 text-left" : "text-left",
        className,
      )}
    >
      {children}
    </div>
  );
}

export { VoicePill, type VoicePillProps } from "@/components/kit/voice-pill/VoicePill";
export {
  VoicePill as ChatVoiceBubble,
  VoicePill as VoiceMessage,
} from "@/components/kit/voice-pill/VoicePill";
