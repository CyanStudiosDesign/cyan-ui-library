"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from "react";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type TerminalStatus = "success" | "error" | "warning" | "info";

export type TerminalStep =
  | { type: "command"; text: string; directory?: string }
  | { type: "output"; lines: string[]; delay?: number }
  | {
      type: "spinner";
      text: string;
      duration?: number;
      done?: string;
      status?: TerminalStatus;
    }
  | { type: "progress"; text: string; duration?: number; done?: string }
  | { type: "pause"; duration?: number }
  | { type: "clear" };

export interface TerminalReplayHandle {
  play: () => void;
  pause: () => void;
  restart: () => void;
  skip: () => void;
}

export interface TerminalReplayProps {
  script?: TerminalStep[];
  title?: string;
  prompt?: string;
  directory?: string;
  chrome?: "window" | "minimal" | "none";
  frame?: "solid" | "inset";
  dots?: "mono" | "color";
  theme?: "auto" | "light" | "dark";
  accentColor?: string;
  windowColor?: string;
  textColor?: string;
  fontFamily?: string;
  fontSize?: number;
  lineHeight?: number;
  height?: number | string;
  radius?: number;
  typingSpeed?: number;
  variance?: number;
  lineDelay?: number;
  startDelay?: number;
  hold?: number;
  loop?: boolean;
  autoplay?: boolean;
  cursor?: "block" | "bar" | "underline";
  copyable?: boolean;
  interactive?: boolean;
  onComplete?: () => void;
  className?: string;
  style?: CSSProperties;
}

/* -------------------------------------------------------------------------- */
/*  Default script                                                            */
/* -------------------------------------------------------------------------- */

export const DEFAULT_SCRIPT: TerminalStep[] = [
  { type: "command", text: "npm create acme@latest my-app" },
  {
    type: "spinner",
    text: "Creating [bold]my-app[/]",
    done: "Created [bold]my-app[/] [muted]in 1.3s[/]",
    duration: 1300,
  },
  {
    type: "spinner",
    text: "Installing packages",
    done: "Installed 214 packages [muted]in 2.1s[/]",
    duration: 2100,
  },
  {
    type: "output",
    lines: ["", "[muted]Next steps[/]", "  cd my-app", "  npm run dev", ""],
    delay: 90,
  },
  { type: "command", text: "cd my-app" },
  { type: "pause", duration: 600 },
];

/* -------------------------------------------------------------------------- */
/*  Palettes                                                                  */
/* -------------------------------------------------------------------------- */

interface Palette {
  window: string;
  frame: string;
  border: string;
  text: string;
  muted: string;
  dim: string;
  dot: string;
  track: string;
  accent: string;
  success: string;
  error: string;
  warning: string;
  info: string;
}

const PALETTES: Record<"light" | "dark", Palette> = {
  dark: {
    window: "#111113",
    frame: "#1c1c1f",
    border: "rgba(255,255,255,0.07)",
    text: "#ececf0",
    muted: "#8b8b94",
    dim: "#5d5d66",
    dot: "#3c3c42",
    track: "rgba(255,255,255,0.1)",
    accent: "#a78bfa",
    success: "#4ade80",
    error: "#f87171",
    warning: "#fbbf24",
    info: "#60a5fa",
  },
  light: {
    window: "#fcfcfd",
    frame: "#ededf0",
    border: "rgba(0,0,0,0.08)",
    text: "#1c1c20",
    muted: "#6e6e78",
    dim: "#a1a1aa",
    dot: "#cfcfd4",
    track: "rgba(0,0,0,0.09)",
    accent: "#7c3aed",
    success: "#16a34a",
    error: "#dc2626",
    warning: "#d97706",
    info: "#2563eb",
  },
};

const COLOR_DOTS = ["#ff5f57", "#febc2e", "#28c840"];
const SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const STATUS_ICON: Record<TerminalStatus, string> = {
  success: "✓",
  error: "✗",
  warning: "!",
  info: "ℹ",
};
const FRAME_PADDING = 8;

/* -------------------------------------------------------------------------- */
/*  Inline markup: [success]…[/] [bold]…[/] etc.                              */
/* -------------------------------------------------------------------------- */

type Tag =
  | "success"
  | "error"
  | "warning"
  | "info"
  | "accent"
  | "muted"
  | "dim"
  | "bold";

interface Segment {
  text: string;
  tags: Tag[];
}

function parseMarkup(input: string): Segment[] {
  const re = /\[(\/|success|error|warning|info|accent|muted|dim|bold)\]/g;
  const out: Segment[] = [];
  const stack: Tag[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(input))) {
    if (m.index > last) {
      out.push({ text: input.slice(last, m.index), tags: [...stack] });
    }
    if (m[1] === "/") stack.pop();
    else stack.push(m[1] as Tag);
    last = re.lastIndex;
  }
  if (last < input.length)
    out.push({ text: input.slice(last), tags: [...stack] });
  return out;
}

const stripMarkup = (s: string) =>
  parseMarkup(s)
    .map((x) => x.text)
    .join("");

function segmentStyle(tags: Tag[]): CSSProperties | undefined {
  if (!tags.length) return undefined;
  const style: CSSProperties = {};
  for (const t of tags) {
    if (t === "bold") style.fontWeight = 600;
    else style.color = `var(--tr-${t})`;
  }
  return style;
}

function Rich({ text }: { text: string }) {
  const segments = useMemo(() => parseMarkup(text), [text]);
  return (
    <>
      {segments.map((s, i) => (
        <span key={i} style={segmentStyle(s.tags)}>
          {s.text}
        </span>
      ))}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Theme detection (theme="auto")                                            */
/* -------------------------------------------------------------------------- */

let probeCtx: CanvasRenderingContext2D | null = null;

/** Normalises any CSS colour (incl. oklch / color-mix results) to RGBA. */
function toRGBA(color: string) {
  if (!probeCtx) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    probeCtx = canvas.getContext("2d", { willReadFrequently: true });
  }
  if (!probeCtx) return { r: 0, g: 0, b: 0, a: 0 };
  probeCtx.clearRect(0, 0, 1, 1);
  probeCtx.fillStyle = "#000";
  probeCtx.fillStyle = color;
  probeCtx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probeCtx.getImageData(0, 0, 1, 1).data;
  return { r, g, b, a: a / 255 };
}

function detectTheme(node: HTMLElement): "light" | "dark" {
  let el: HTMLElement | null = node.parentElement;
  while (el) {
    const { r, g, b, a } = toRGBA(getComputedStyle(el).backgroundColor);
    if (a > 0.5) {
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      return lum > 0.5 ? "light" : "dark";
    }
    el = el.parentElement;
  }
  const root = document.documentElement;
  if (root.classList.contains("dark") || root.dataset.theme === "dark")
    return "dark";
  if (root.classList.contains("light") || root.dataset.theme === "light")
    return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function useResolvedTheme(
  ref: RefObject<HTMLElement | null>,
  theme: "auto" | "light" | "dark"
) {
  const [resolved, setResolved] = useState<"light" | "dark">(
    theme === "light" ? "light" : "dark"
  );

  useEffect(() => {
    if (theme !== "auto") return;
    const node = ref.current;
    if (!node) return;
    const detect = () => setResolved(detectTheme(node));
    const frame = requestAnimationFrame(detect);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", detect);
    const mo = new MutationObserver(detect);
    const opts = {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme", "data-mode"],
    };
    mo.observe(document.documentElement, opts);
    if (document.body) mo.observe(document.body, opts);
    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", detect);
      mo.disconnect();
    };
  }, [theme, ref]);

  return theme === "auto" ? resolved : theme;
}

/* -------------------------------------------------------------------------- */
/*  Playback engine bits                                                      */
/* -------------------------------------------------------------------------- */

type LineBody =
  | { kind: "command"; dir: string; text: string }
  | { kind: "output"; text: string }
  | { kind: "spinner"; text: string; frame: number }
  | { kind: "result"; status: TerminalStatus; text: string }
  | { kind: "progress"; text: string; pct: number };
type Line = LineBody & { id: number };

interface ActivePrompt {
  dir: string;
  text: string;
  typing: boolean;
}

interface Ctl {
  run: number;
  userPaused: boolean;
  offscreen: boolean;
  skip: boolean;
  state: "idle" | "playing" | "ended";
  waiters: Set<() => void>;
  gates: Array<() => void>;
}

const CANCEL = Symbol("terminal-replay-cancel");

const isPaused = (c: Ctl) => c.userPaused || c.offscreen;

function flushGates(c: Ctl) {
  if (isPaused(c)) return;
  c.gates.splice(0).forEach((f) => f());
}

function releaseAll(c: Ctl) {
  c.waiters.forEach((f) => f());
  c.gates.splice(0).forEach((f) => f());
}

function charDelay(ch: string, speed: number, variance: number) {
  const base = 1000 / Math.max(speed, 1);
  const v = Math.min(Math.max(variance, 0), 1);
  let d = base * (1 + (Math.random() * 2 - 1) * v * 0.8);
  if (v > 0) {
    if (" /-.".includes(ch)) d *= 1 + v * 0.6;
    if (Math.random() < v * 0.05) d += base * v * 6; // little hesitation
  }
  return Math.max(d, 8);
}

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* -------------------------------------------------------------------------- */
/*  Small presentational pieces                                               */
/* -------------------------------------------------------------------------- */

function Caret({
  shape,
  blinking,
}: {
  shape: "block" | "bar" | "underline";
  blinking: boolean;
}) {
  const style: CSSProperties = {
    display: "inline-block",
    background: "var(--tr-accent)",
    animation: blinking ? "tr-blink 1.1s steps(1) infinite" : undefined,
  };
  if (shape === "block") {
    Object.assign(style, {
      width: "0.6em",
      height: "1.15em",
      verticalAlign: "text-bottom",
    });
  } else if (shape === "bar") {
    Object.assign(style, {
      width: 2,
      height: "1.15em",
      verticalAlign: "text-bottom",
    });
  } else {
    Object.assign(style, {
      width: "0.6em",
      height: 2,
      verticalAlign: "baseline",
      transform: "translateY(1px)",
    });
  }
  return <span aria-hidden className="tr-caret" style={style} />;
}

function PromptPrefix({ dir, prompt }: { dir: string; prompt: string }) {
  return (
    <span className="shrink-0 whitespace-pre">
      {dir ? <span style={{ color: "var(--tr-muted)" }}>{dir} </span> : null}
      <span style={{ color: "var(--tr-accent)" }}>{prompt}</span>{" "}
    </span>
  );
}

function CopyButton({
  copied,
  onCopy,
}: {
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy command"}
      onClick={(e) => {
        e.stopPropagation();
        onCopy();
      }}
      onKeyDown={(e) => e.stopPropagation()}
      className="ml-2 inline-flex h-5 w-5 shrink-0 items-center justify-center self-center rounded opacity-0 transition-opacity hover:bg-white/10 focus-visible:opacity-100 group-hover/line:opacity-100 [@media(hover:none)]:opacity-100"
      style={{ color: copied ? "var(--tr-success)" : "var(--tr-muted)" }}
    >
      {copied ? (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export const TerminalReplay = forwardRef<
  TerminalReplayHandle,
  TerminalReplayProps
>(function TerminalReplay(props, ref) {
  const {
    script = DEFAULT_SCRIPT,
    title = "my-app — zsh",
    prompt = "❯",
    directory = "~",
    chrome = "window",
    frame = "inset",
    dots = "mono",
    theme = "auto",
    accentColor,
    windowColor,
    textColor,
    fontFamily,
    fontSize = 13,
    lineHeight = 1.7,
    height = 360,
    radius = 16,
    typingSpeed = 26,
    variance = 0.5,
    lineDelay = 70,
    startDelay = 700,
    hold = 3200,
    loop = true,
    autoplay = true,
    cursor = "block",
    copyable = true,
    interactive = true,
    onComplete,
    className,
    style,
  } = props;

  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [lines, setLines] = useState<Line[]>([]);
  const [active, setActive] = useState<ActivePrompt | null>(null);
  const [overflowing, setOverflowing] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const resolved = useResolvedTheme(rootRef, theme);

  /* Latest props for the async engine, without restarting it. */
  const cfgRef = useRef({
    directory,
    typingSpeed,
    variance,
    lineDelay,
    startDelay,
    hold,
    loop,
    prompt,
    onComplete,
  });
  const scriptRef = useRef(script);
  useIsoLayoutEffect(() => {
    cfgRef.current = { directory, typingSpeed, variance, lineDelay, startDelay, hold, loop, prompt, onComplete };
    scriptRef.current = script;
  }, [directory, typingSpeed, variance, lineDelay, startDelay, hold, loop, prompt, onComplete, script]);
  const scriptKey = useMemo(() => JSON.stringify(script), [script]);

  const idRef = useRef(0);
  const ctl = useRef<Ctl>({
    run: 0,
    userPaused: !autoplay,
    offscreen: autoplay,
    skip: false,
    state: "idle",
    waiters: new Set(),
    gates: [],
  });
  const startRef = useRef<() => void>(() => {});

  /* ---------------------------- the session ---------------------------- */

  const runSession = useCallback(async (run: number) => {
    const c = ctl.current;
    const steps = scriptRef.current;
    const cfg = () => cfgRef.current;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        if (c.skip || c.run !== run) return resolve();
        const done = () => {
          clearTimeout(timer);
          c.waiters.delete(done);
          resolve();
        };
        const timer = setTimeout(done, ms);
        c.waiters.add(done);
      });

    const checkpoint = async () => {
      while (isPaused(c)) {
        await new Promise<void>((r) => c.gates.push(r));
        if (c.run !== run) throw CANCEL;
      }
      if (c.run !== run) throw CANCEL;
    };

    const tick = async (ms: number) => {
      await wait(ms);
      await checkpoint();
    };

    const add = (body: LineBody) => {
      const id = ++idRef.current;
      setLines((l) => [...l, { ...body, id } as Line]);
      return id;
    };
    const replace = (id: number, body: LineBody) =>
      setLines((l) =>
        l.map((x) => (x.id === id ? ({ ...body, id } as Line) : x))
      );

    let dir = cfg().directory;
    const upcomingDir = (from: number) => {
      for (let j = from; j < steps.length; j++) {
        const s = steps[j];
        if (s.type === "command") return s.directory ?? dir;
      }
      return dir;
    };

    setLines([]);
    setActive(
      steps[0]?.type === "command"
        ? { dir: upcomingDir(0), text: "", typing: false }
        : null
    );
    await tick(cfg().startDelay);
    c.skip = false;

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];

      switch (step.type) {
        case "command": {
          if (step.directory) dir = step.directory;
          setActive({ dir, text: "", typing: false });
          await tick(i === 0 ? 0 : 280);

          const text = step.text;
          for (let k = 1; k <= text.length; k++) {
            if (c.skip) {
              setActive({ dir, text, typing: true });
              break;
            }
            setActive({ dir, text: text.slice(0, k), typing: true });
            await tick(
              charDelay(text[k - 1], cfg().typingSpeed, cfg().variance)
            );
          }
          setActive({ dir, text, typing: false });
          await tick(240); // "press enter"
          add({ kind: "command", dir, text });
          setActive(null);
          await tick(160);
          break;
        }

        case "output": {
          for (const line of step.lines) {
            await tick(step.delay ?? cfg().lineDelay);
            add({ kind: "output", text: line });
          }
          break;
        }

        case "spinner": {
          const duration = step.duration ?? 1400;
          const id = add({ kind: "spinner", text: step.text, frame: 0 });
          let elapsed = 0;
          let frame = 0;
          while (elapsed < duration && !c.skip) {
            await tick(80);
            elapsed += 80;
            frame += 1;
            replace(id, { kind: "spinner", text: step.text, frame });
          }
          replace(id, {
            kind: "result",
            status: step.status ?? "success",
            text: step.done ?? step.text,
          });
          break;
        }

        case "progress": {
          const duration = step.duration ?? 1800;
          const id = add({ kind: "progress", text: step.text, pct: 0 });
          let elapsed = 0;
          while (elapsed < duration && !c.skip) {
            await tick(50);
            elapsed += 50;
            const pct = easeInOut(Math.min(elapsed / duration, 1)) * 100;
            replace(id, { kind: "progress", text: step.text, pct });
          }
          if (step.done) {
            replace(id, { kind: "result", status: "success", text: step.done });
          } else {
            replace(id, { kind: "progress", text: step.text, pct: 100 });
          }
          break;
        }

        case "pause": {
          await tick(step.duration ?? 800);
          break;
        }

        case "clear": {
          setLines([]);
          setActive(null);
          break;
        }
      }

      c.skip = false;
    }

    // Idle prompt while the finished session stays on screen.
    setActive({ dir, text: "", typing: false });
    c.state = "ended";
    cfg().onComplete?.();

    if (cfg().loop) {
      await tick(cfg().hold);
      c.skip = false;
      startRef.current();
    }
  }, []);

  const start = useCallback(() => {
    const c = ctl.current;
    c.run += 1;
    c.skip = false;
    c.state = "playing";
    releaseAll(c); // let any previous run notice it was cancelled
    runSession(c.run).catch((err) => {
      if (err !== CANCEL) console.error(err);
    });
  }, [runSession]);
  useIsoLayoutEffect(() => {
    startRef.current = start;
  }, [start]);

  const skipStep = useCallback(() => {
    const c = ctl.current;
    c.skip = true;
    c.waiters.forEach((f) => f());
  }, []);

  /* ------------------------- visibility / autoplay ---------------------- */

  useEffect(() => {
    const c = ctl.current;
    const el = rootRef.current;
    if (!autoplay || !el || typeof IntersectionObserver === "undefined") {
      c.offscreen = false;
      flushGates(c);
      return;
    }
    c.offscreen = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        c.offscreen = !entry.isIntersecting;
        flushGates(c);
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [autoplay]);

  /* ---------------------------- (re)start run --------------------------- */

  useEffect(() => {
    const c = ctl.current;
    startRef.current();
    return () => {
      c.run += 1;
      releaseAll(c);
    };
  }, [scriptKey]);

  /* ------------------------------ imperative ---------------------------- */

  useImperativeHandle(
    ref,
    () => ({
      play: () => {
        const c = ctl.current;
        c.userPaused = false;
        if (c.state === "ended" && !cfgRef.current.loop) startRef.current();
        flushGates(c);
      },
      pause: () => {
        ctl.current.userPaused = true;
      },
      restart: () => {
        ctl.current.userPaused = false;
        startRef.current();
      },
      skip: skipStep,
    }),
    [skipStep]
  );

  /* ------------------------------ auto scroll --------------------------- */

  useIsoLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    const over = el.scrollHeight > el.clientHeight + 1;
    setOverflowing((prev) => (prev === over ? prev : over));
  }, [lines, active]);

  /* ------------------------------ interaction --------------------------- */

  const advance = () => {
    if (!interactive) return;
    const c = ctl.current;
    if (c.state === "ended" && !cfgRef.current.loop) startRef.current();
    else skipStep();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && interactive) {
      e.preventDefault();
      advance();
    }
  };

  const copy = async (id: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
    } catch {
      /* clipboard unavailable – ignore */
    }
  };

  /* -------------------------------- styling ----------------------------- */

  const pal = PALETTES[resolved];
  const vars: Record<string, string> = {
    "--tr-window": windowColor ?? pal.window,
    "--tr-frame": windowColor
      ? `color-mix(in srgb, ${windowColor}, ${
          resolved === "light" ? "#000" : "#fff"
        } 6%)`
      : pal.frame,
    "--tr-border": pal.border,
    "--tr-text": textColor ?? pal.text,
    "--tr-muted": pal.muted,
    "--tr-dim": pal.dim,
    "--tr-track": pal.track,
    "--tr-accent": accentColor ?? pal.accent,
    "--tr-success": pal.success,
    "--tr-error": pal.error,
    "--tr-warning": pal.warning,
    "--tr-info": pal.info,
  };

  const showBar = chrome !== "none";
  const inset = frame === "inset";
  const dotColors = dots === "color" ? COLOR_DOTS : [pal.dot, pal.dot, pal.dot];
  const innerRadius = Math.max(radius - FRAME_PADDING - 1, 0);

  const rootStyle = {
    ...vars,
    height: typeof height === "number" ? `${height}px` : height,
    borderRadius: radius,
    border: "1px solid var(--tr-border)",
    background: inset ? "var(--tr-frame)" : "var(--tr-window)",
    color: "var(--tr-text)",
    fontFamily:
      fontFamily ??
      'var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace)',
    fontSize,
    lineHeight,
    ...style,
  } as CSSProperties;

  const fade = overflowing
    ? "linear-gradient(to bottom, transparent 0, #000 40px)"
    : undefined;

  const transcript = useMemo(
    () =>
      script
        .map((s) => {
          switch (s.type) {
            case "command":
              return `$ ${s.text}`;
            case "output":
              return s.lines.map(stripMarkup).join("\n");
            case "spinner":
            case "progress":
              return stripMarkup(s.done ?? s.text);
            default:
              return "";
          }
        })
        .filter(Boolean)
        .join("\n"),
    [script]
  );

  const lineClass =
    "group/line flex items-baseline whitespace-pre-wrap break-words";
  const lineStyle: CSSProperties = { minHeight: `${lineHeight}em` };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={title || "Terminal session"}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? advance : undefined}
      onKeyDown={onKeyDown}
      className={[
        "relative flex w-full flex-col overflow-hidden shadow-[2px_4px_12px_rgba(0,0,0,0.08)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--tr-accent)]",
        interactive ? "cursor-default" : "",
        className ?? "",
      ].join(" ")}
      style={rootStyle}
    >
      <style>{`@keyframes tr-blink{0%,50%{opacity:1}50.01%,100%{opacity:0}}@media (prefers-reduced-motion:reduce){.tr-caret{animation:none!important}}`}</style>
      <pre className="sr-only">{transcript}</pre>

      {showBar && (
        <div
          aria-hidden
          className="grid h-10 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 px-4"
          style={{
            borderBottom: inset ? undefined : "1px solid var(--tr-border)",
          }}
        >
          <div className="flex items-center gap-2">
            {chrome === "window" &&
              dotColors.map((color, i) => (
                <span
                  key={i}
                  className="h-3 w-3 rounded-full"
                  style={{ background: color }}
                />
              ))}
          </div>
          <div
            className="max-w-full truncate text-center"
            style={{ color: "var(--tr-muted)", fontSize: "0.95em" }}
          >
            {title}
          </div>
          <div />
        </div>
      )}

      <div
        aria-hidden
        className="relative min-h-0 flex-1 overflow-hidden"
        style={
          inset
            ? {
                background: "var(--tr-window)",
                margin: showBar
                  ? `0 ${FRAME_PADDING}px ${FRAME_PADDING}px`
                  : FRAME_PADDING,
                borderRadius: innerRadius,
                border: "1px solid var(--tr-border)",
              }
            : undefined
        }
      >
        <div
          ref={scrollRef}
          className="h-full overflow-hidden"
          style={{ maskImage: fade, WebkitMaskImage: fade }}
        >
          <div className="px-5 py-4">
            {lines.map((line) => {
              switch (line.kind) {
                case "command":
                  return (
                    <div key={line.id} className={lineClass} style={lineStyle}>
                      <PromptPrefix
                        dir={line.dir}
                        prompt={prompt}
                      />
                      <span>{line.text}</span>
                      {copyable && (
                        <CopyButton
                          copied={copiedId === line.id}
                          onCopy={() => copy(line.id, line.text)}
                        />
                      )}
                    </div>
                  );
                case "output":
                  return (
                    <div key={line.id} className={lineClass} style={lineStyle}>
                      <span>
                        <Rich text={line.text} />
                      </span>
                    </div>
                  );
                case "spinner":
                  return (
                    <div key={line.id} className={lineClass} style={lineStyle}>
                      <span style={{ color: "var(--tr-accent)" }}>
                        {SPINNER_FRAMES[line.frame % SPINNER_FRAMES.length]}
                      </span>
                      <span>&nbsp;</span>
                      <span>
                        <Rich text={line.text} />
                      </span>
                    </div>
                  );
                case "result":
                  return (
                    <div key={line.id} className={lineClass} style={lineStyle}>
                      <span style={{ color: `var(--tr-${line.status})` }}>
                        {STATUS_ICON[line.status]}
                      </span>
                      <span>&nbsp;</span>
                      <span>
                        <Rich text={line.text} />
                      </span>
                    </div>
                  );
                case "progress":
                  return (
                    <div
                      key={line.id}
                      className="flex items-center gap-3"
                      style={lineStyle}
                    >
                      <span>
                        <Rich text={line.text} />
                      </span>
                      <span
                        className="relative h-1.5 w-40 max-w-[40%] shrink-0 overflow-hidden rounded-full"
                        style={{ background: "var(--tr-track)" }}
                      >
                        <span
                          className="absolute inset-y-0 left-0 rounded-full"
                          style={{
                            width: `${line.pct}%`,
                            background: "var(--tr-accent)",
                          }}
                        />
                      </span>
                      <span
                        className="tabular-nums"
                        style={{ color: "var(--tr-muted)" }}
                      >
                        {Math.round(line.pct)}%
                      </span>
                    </div>
                  );
              }
            })}

            {active && (
              <div className={lineClass} style={lineStyle}>
                <PromptPrefix dir={active.dir} prompt={prompt} />
                <span>
                  {active.text}
                  <Caret shape={cursor} blinking={!active.typing} />
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

export default TerminalReplay;
