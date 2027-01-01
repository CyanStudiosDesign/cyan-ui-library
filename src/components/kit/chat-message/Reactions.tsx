"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SmilePlus } from "lucide-react";
import { cn } from "@/lib/cn";
import { useComponentSound, type SoundProfile } from "@/lib/sound-engine";
import styles from "./Reactions.module.css";

const stillness = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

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

type Chip = { e: string; n: number; mine: boolean; landing: boolean };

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

type Flight = { e: string; fx: number; fy: number; tx: number; ty: number };

const START: Chip[] = [
  { e: "🚀", n: 3, mine: false, landing: false },
  { e: "🔥", n: 2, mine: false, landing: false },
];

const EMO = 34;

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

export interface ReactionsProps {
  /** Message text shown inside the morphing pill. */
  message?: string;
  /** How much the emoji under the pointer swells (0..100). */
  magnify?: number;
  /** Reaction emoji preset ("Work" | "Classic" | "Hearts"). */
  set?: "Work" | "Classic" | "Hearts" | string;
  /** Message pill corner radius in px. */
  corner?: number;
  /** Sound character preset. */
  sound?: SoundProfile;
  /** Volume multiplier (0..1). */
  volume?: number;
  className?: string;
}

export function Reactions({
  message = "Shipped the new onboarding flow",
  magnify = 50,
  set = "Work",
  corner = 20,
  sound = "hush",
  volume = 0.2,
  className,
}: ReactionsProps = {}) {
  const still = stillness();
  const emo = REACTION_SETS[set] ?? REACTION_SETS.Work;
  const [chips, setChips] = useState<Chip[]>(START);
  const [open, setOpen] = useState(false);
  const [hx, setHx] = useState<number | null>(null);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [landed, setLanded] = useState<string | null>(null);

  const pending = useRef<{ e: string; fx: number; fy: number } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [textW, setTextW] = useState(0);
  const shut = useRef(0);
  const hold = useRef<{ t: number; sliding: boolean; touch: boolean }>({
    t: 0,
    sliding: false,
    touch: false,
  });

  const { play, select } = useComponentSound({ sound, volume });

  useEffect(() => () => clearTimeout(shut.current), []);

  useLayoutEffect(() => {
    if (textRef.current) setTextW(textRef.current.offsetWidth);
  }, [corner, message]);

  const show = () => {
    clearTimeout(shut.current);
    if (!open) {
      play("open");
      setOpen(true);
    }
  };

  const hide = (ms = 0) => {
    clearTimeout(shut.current);
    shut.current = window.setTimeout(() => {
      setOpen(false);
      setHx(null);
    }, ms);
  };

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      const wrap = root.current?.querySelector(`.${styles.rxnAddWrap}`);
      const msg = root.current?.querySelector(`.${styles.rxnMorph}`);
      const n = e.target as Node;
      if (wrap && !wrap.contains(n) && !msg?.contains(n)) hide();
    };
    document.addEventListener("pointerdown", away, true);
    return () => document.removeEventListener("pointerdown", away, true);
  }, [open]);

  const along = (clientX: number) => {
    const p = pill.current;
    if (!p) return null;
    const b = p.getBoundingClientRect();
    const k = b.width / p.offsetWidth || 1;
    const x = (clientX - b.left) / k;
    return x < 0 || x > p.offsetWidth ? null : x;
  };

  const local = (r: DOMRect) => {
    const b = root.current!.getBoundingClientRect();
    const k = b.width / root.current!.offsetWidth || 1;
    return {
      x: (r.left + r.width / 2 - b.left) / k,
      y: (r.top + r.height / 2 - b.top) / k,
    };
  };

  const pick = (e: string, from: HTMLElement) => {
    const at = local(from.getBoundingClientRect());
    setOpen(false);
    setHx(null);
    const had = chips.find((c) => c.e === e);
    if (had?.mine) return;
    select(true);
    pending.current = { e, fx: at.x, fy: at.y };
    setChips((l) =>
      had
        ? l.map((c) =>
            c.e === e ? { ...c, n: c.n + 1, mine: true, landing: !still } : c,
          )
        : [...l, { e, n: 1, mine: true, landing: !still }],
    );
  };

  useLayoutEffect(() => {
    const p = pending.current;
    if (!p || still) {
      pending.current = null;
      return;
    }
    const el = root.current?.querySelector<HTMLElement>(
      `[data-emoji="${p.e}"] .${styles.rxnChipE}`,
    );
    if (!el) return;
    pending.current = null;
    const to = local(el.getBoundingClientRect());
    setFlight({ e: p.e, fx: p.fx, fy: p.fy, tx: to.x, ty: to.y });
  }, [chips, still]);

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

  const press = (e: string) => {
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
    hold.current.touch = touch;
    if (!touch) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* scripted pointer */
    }
    clearTimeout(hold.current.t);
    hold.current.sliding = false;
    hold.current.t = window.setTimeout(() => {
      hold.current.sliding = true;
      show();
    }, 260);
  };

  const onAddMove = (e: React.PointerEvent) => {
    if (!hold.current.sliding) return;
    setHx(along(e.clientX));
  };

  const onAddUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!hold.current.touch) return;
    clearTimeout(hold.current.t);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* never captured */
    }
    if (hold.current.sliding) {
      hold.current.sliding = false;
      const x = along(e.clientX);
      const i = x === null ? -1 : Math.floor((x - 6) / EMO);
      const el =
        i >= 0
          ? pill.current?.querySelectorAll<HTMLElement>(`.${styles.rxnEmo}`)[i]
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
    i === on && !still ? 1 + (magnify / 100) * 0.34 : 1;
  const r = Math.max(0, corner);
  const morphWidth = open ? EMO * emo.length + 12 : textW || undefined;

  return (
    <div
      ref={root}
      className={cn(styles.rxn, className)}
      style={{ "--rxn-r": `${r}px` } as React.CSSProperties}
    >
      <div className={styles.rxnMsg}>
        <div
          className={styles.rxnMorph}
          style={{
            width: morphWidth ? `${morphWidth}px` : "auto",
            borderRadius: open ? "24px" : `${r}px`,
          }}
        >
          <span
            ref={textRef}
            className={cn(styles.rxnText, open && styles.rxnTextHidden)}
            aria-hidden={open || undefined}
          >
            {message}
          </span>
          {open && (
            <div
              ref={pill}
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
        </div>
      </div>

      <div className={styles.rxnRow}>
        {chips.map((c) => (
          <button
            key={c.e}
            type="button"
            className={styles.rxnChip}
            data-emoji={c.e}
            data-mine={c.mine || undefined}
            aria-pressed={c.mine}
            aria-label={`${c.e} ${c.n}`}
            onClick={() => press(c.e)}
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
              if (hold.current.touch) {
                hold.current.touch = false;
                return;
              }
              if (open) hide();
              else show();
            }}
          >
            <SmilePlus size={18} strokeWidth={2} />
          </button>
        </span>
      </div>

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

export default Reactions;
