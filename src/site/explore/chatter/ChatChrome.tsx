"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, AudioLines, Pause, Play, Plus, Send, Trash2 } from "lucide-react";
import { AvatarProfile } from "@/components/ui/avatar";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { GlassLayer } from "@/lib/liquid-glass/glass-layer";
import { playSound, useComponentSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export interface ChatThreadPreview {
  id: string;
  name: string;
  preview: string;
  time: string;
  activeAgo?: string;
  online?: boolean;
  unread?: boolean;
  color: string;
  imageUrl?: string;
}

export interface ChatListProps {
  chat: {
    id: string;
    name: string;
    preview: string;
    time: string;
    imageUrl?: string;
    unread?: boolean;
  };
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function ChatList({ chat, selected, onClick, className }: ChatListProps) {
  const reduced = useReducedMotion();
  const initials = chat.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <button
      type="button"
      onClick={() => {
        playSound("tick", { volume: 0.35 });
        onClick?.();
      }}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left cursor-pointer",
        !reduced &&
          "transition-all duration-200 ease-[cubic-bezier(0.22,1.25,0.36,1)] active:scale-[0.985]",
        selected ? "bg-subtle" : "hover:bg-surface/80",
        className,
      )}
    >
      <AvatarProfile
        imageUrl={chat.imageUrl ?? ""}
        imageAlt={chat.name}
        fallbackText={initials}
        className="h-10 w-10 shrink-0 text-xs"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <Text variant="h4" className="truncate text-fg">
            {chat.name}
          </Text>
          <span className="shrink-0 text-[11px] text-fg-subtle">{chat.time}</span>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <Text
            variant="para"
            className={cn("truncate text-xs", chat.unread ? "text-fg" : "text-fg-muted")}
          >
            {chat.preview}
          </Text>
          {chat.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-fg" />}
        </div>
      </div>
    </button>
  );
}

export const ChatListItem = ChatList;

export interface ChatComposerProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSend?: (text: string) => void;
  onVoiceClick?: () => void;
  onAttachClick?: () => void;
  onQuickLike?: () => void;
  placeholder?: string;
  /** Enables wavy spring expansion and tactile button bounce. */
  wavy?: boolean;
  /** Enables optical Liquid Glass surfaces on the attach button and input pill. */
  liquid?: boolean;
  /** Shows the detached circular + attach button on the left. */
  showAttach?: boolean;
  /** Optional custom icon for the attach button. */
  attachIcon?: React.ReactNode;
  /** Optional extra controls rendered inside the composer before the audio/send button. */
  actionsSlot?: React.ReactNode;
  /** Optional footer row rendered inside the expanded composer. */
  footerSlot?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function ChatComposerAttachButton({
  liquid = false,
  wavy = true,
  icon,
  onClick,
  disabled,
  className,
}: {
  liquid?: boolean;
  wavy?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label="Add attachment"
      onClick={() => {
        playSound("tick", { volume: 0.35 });
        onClick?.();
      }}
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border text-fg shadow-[0_2px_10px_rgba(0,0,0,0.06)] cursor-pointer disabled:opacity-50",
        liquid ? "bg-surface/40 backdrop-blur-md" : "bg-surface hover:bg-subtle",
        wavy &&
          !reduced &&
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1.3,0.36,1)] hover:scale-105 active:scale-90",
        className,
      )}
    >
      {liquid && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <GlassLayer
            material="clear"
            tint={0.08}
            blur={3}
            optics={{
              refraction: 0.85,
              dispersion: 0.2,
              reflection: 0.8,
              fresnel: 1.25,
              cursorLight: true,
              dark: { tintColor: "#ffffff", tint: 0.06 },
            }}
          />
        </span>
      )}
      <span className="relative z-10 flex items-center justify-center">
        {icon ?? <Plus className="h-4 w-4 stroke-[1.8]" />}
      </span>
    </button>
  );
}

export function ChatComposerActionButton({
  hasText,
  wavy = true,
  onSend,
  onVoice,
  disabled,
  className,
}: {
  hasText: boolean;
  wavy?: boolean;
  onSend?: () => void;
  onVoice?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={hasText ? "Send message" : "Voice input"}
      onClick={() => {
        playSound("click");
        if (hasText) onSend?.();
        else onVoice?.();
      }}
      className={cn(
        "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fg text-canvas cursor-pointer disabled:opacity-50",
        wavy &&
          !reduced &&
          "transition-all duration-300 ease-[cubic-bezier(0.22,1.35,0.36,1)] hover:scale-110 active:scale-90",
        hasText && wavy && !reduced && "scale-105",
        className,
      )}
    >
      <span
        className={cn(
          "absolute flex items-center justify-center transition-all duration-200",
          hasText ? "scale-0 rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100",
        )}
      >
        <AudioLines className="h-4 w-4" />
      </span>
      <span
        className={cn(
          "absolute flex items-center justify-center transition-all duration-200",
          hasText ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-45 opacity-0",
        )}
      >
        <ArrowUp className="h-4 w-4 stroke-[2.2]" />
      </span>
    </button>
  );
}

function ChatComposerInlineRecorder({
  onDiscard,
  onSend,
}: {
  onDiscard: () => void;
  onSend: (durationLabel: string) => void;
}) {
  const [paused, setPaused] = useState(false);
  const [ms, setMs] = useState(0);
  const [levels, setLevels] = useState<number[]>([]);
  const [entered, setEntered] = useState(false);
  const rawRef = useRef<number[]>([]);
  const timerRef = useRef<number>(0);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef(0);
  const { play } = useComponentSound({ sound: "hush", volume: 0.2 });

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const formatMs = (totalMs: number) => {
    const s = Math.floor(totalMs / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  useEffect(() => {
    if (paused) {
      window.clearInterval(timerRef.current);
      return;
    }
    lastTickRef.current = performance.now();
    timerRef.current = window.setInterval(() => {
      const now = performance.now();
      elapsedRef.current += now - lastTickRef.current;
      lastTickRef.current = now;
      const t = elapsedRef.current / 1000;
      const syll = Math.abs(Math.sin(t * 6.1) * Math.sin(t * 1.9 + 0.7));
      const phrase = Math.sin(t * 0.9 + 0.4) > -0.55 ? 1 : 0.1;
      const lvl = Math.min(1, 0.06 + syll * phrase * (0.5 + Math.random() * 0.5));
      rawRef.current.push(lvl);
      setLevels(rawRef.current.slice(-24));
      setMs(elapsedRef.current);
    }, 70);
    return () => window.clearInterval(timerRef.current);
  }, [paused]);

  const bars = Array.from({ length: 24 }, (_, idx) => {
    const sampleIdx = levels.length - 24 + idx;
    return sampleIdx >= 0 ? levels[sampleIdx] : 0;
  });

  return (
    <div
      className={cn(
        "flex w-full origin-right items-center gap-2 py-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)]",
        entered ? "translate-x-0 scale-x-100 opacity-100" : "translate-x-6 scale-x-90 opacity-0",
      )}
    >
      <button
        type="button"
        aria-label="Discard voice note"
        onClick={() => {
          play("close");
          onDiscard();
        }}
        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-rose-500/12 text-rose-500 transition-all duration-200 hover:bg-rose-500/20 active:scale-90"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        aria-label={paused ? "Resume recording" : "Pause recording"}
        onClick={() => {
          play(paused ? "toggleOn" : "toggleOff");
          setPaused((p) => !p);
        }}
        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-subtle text-fg transition-all duration-200 hover:bg-fg/15 active:scale-90"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Pause className="h-3.5 w-3.5 fill-current" />
        )}
      </button>

      <span className="min-w-[30px] shrink-0 text-xs font-medium tabular-nums text-fg">
        {formatMs(ms)}
      </span>

      <div className="flex h-6 min-w-0 flex-1 items-center justify-between gap-[2px]">
        {bars.map((v, i) => (
          <span
            key={i}
            className="w-[2px] rounded-full bg-fg/75 transition-[height] duration-75 ease-out"
            style={{ height: `${Math.round(3 + v * 18)}px` }}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Send voice note"
        onClick={() => {
          play("select");
          onSend(formatMs(ms));
        }}
        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_2px_10px_rgba(16,185,129,0.35)] transition-all duration-200 hover:bg-emerald-600 active:scale-90"
      >
        <Send className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export function ChatComposer({
  value: controlledValue,
  defaultValue = "",
  onValueChange,
  onSend,
  onVoiceClick,
  onAttachClick,
  onQuickLike,
  placeholder = "Ask anything",
  wavy = true,
  liquid = false,
  showAttach = true,
  attachIcon,
  actionsSlot,
  footerSlot,
  disabled = false,
  className,
}: ChatComposerProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const [isMultiline, setIsMultiline] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const reduced = useReducedMotion();

  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const hasText = value.trim().length > 0;

  const updateValue = (next: string) => {
    if (controlledValue === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    const nextHeight = Math.min(140, Math.max(22, el.scrollHeight));
    el.style.height = `${nextHeight}px`;
    setIsMultiline(nextHeight > 30);
  }, [value]);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend?.(trimmed);
    updateValue("");
  };

  return (
    <div className={cn("flex w-full items-end gap-2 px-3 py-2.5", className)}>
      {showAttach && (
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)]",
            voiceActive
              ? "pointer-events-none -mr-2 w-0 scale-75 opacity-0"
              : "w-10 scale-100 opacity-100",
          )}
        >
          <ChatComposerAttachButton
            liquid={liquid}
            wavy={wavy}
            icon={attachIcon}
            onClick={onAttachClick}
            disabled={disabled || voiceActive}
          />
        </div>
      )}

      <div
        className={cn(
          "relative flex flex-1 flex-col overflow-hidden border border-border px-3 py-1 shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-all duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)]",
          isMultiline && !voiceActive ? "rounded-3xl" : "rounded-full",
          liquid ? "bg-surface/40 backdrop-blur-md" : "bg-surface",
          focused && !voiceActive && wavy && !reduced && "scale-[1.01]",
        )}
      >
        {liquid && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
          >
            <GlassLayer
              material="clear"
              tint={0.07}
              blur={3}
              optics={{
                refraction: 0.85,
                dispersion: 0.18,
                reflection: 0.78,
                fresnel: 1.2,
                cursorLight: true,
                dark: { tintColor: "#ffffff", tint: 0.05 },
              }}
            />
          </span>
        )}

        <div className="relative z-10 flex items-end gap-2">
          {voiceActive ? (
            <ChatComposerInlineRecorder
              onDiscard={() => setVoiceActive(false)}
              onSend={(durationLabel) => {
                setVoiceActive(false);
                onSend?.(`Voice note (${durationLabel})`);
              }}
            />
          ) : (
            <>
              <textarea
                ref={textareaRef}
                rows={1}
                value={value}
                disabled={disabled}
                placeholder={placeholder}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onChange={(e) => updateValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit();
                  }
                }}
                className="my-1.5 max-h-[140px] min-h-[22px] w-full resize-none bg-transparent text-xs leading-[22px] text-fg placeholder:text-fg-subtle outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-0 sm:text-[13px]"
              />

              {actionsSlot}

              <ChatComposerActionButton
                hasText={hasText}
                wavy={wavy}
                onSend={submit}
                onVoice={() => {
                  setVoiceActive(true);
                  (onVoiceClick ?? onQuickLike)?.();
                }}
                disabled={disabled}
              />
            </>
          )}
        </div>

        {footerSlot && !voiceActive && (
          <div className="relative z-10 mt-1.5 border-t border-border/60 pt-1.5">
            {footerSlot}
          </div>
        )}
      </div>
    </div>
  );
}
