"use client";

import React, { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { VoicePill } from "@/components/kit/voice-pill/VoicePill";
import { Transition } from "@/lib/animate";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import { useReducedMotion } from "@/motion/wavy";

export type ChatSender = "user" | "peer" | "assistant";

const QUICK_REACTIONS = ["❤️", "🔥", "👍", "😂"] as const;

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
        "flex w-full flex-col",
        isOutgoing ? "items-end" : "items-start",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-full items-start gap-2.5",
          isOutgoing ? "justify-end" : "justify-start",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function ChatMessageAvatar({
  src,
  name,
  color = "#0ea5e9",
  online,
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

export function ChatBubble({
  from = "peer",
  tail = true,
  roundness = 22,
  color,
  initialReactions = [],
  holdToReact = true,
  children,
  className,
}: {
  from?: ChatSender;
  tail?: boolean;
  /** Border radius in px. */
  roundness?: number;
  /** Optional hex background color. */
  color?: string;
  initialReactions?: string[];
  holdToReact?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const isOutgoing = from === "user";
  const reduced = useReducedMotion();

  const [reactions, setReactions] = useState<string[]>(initialReactions);
  const [pickerOpen, setPickerOpen] = useState(false);
  const holdTimerRef = useRef<number | null>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReactions(initialReactions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialReactions.join(",")]);

  useEffect(() => {
    if (!pickerOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (bubbleRef.current && !bubbleRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPickerOpen(false);
      }
    };
    window.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [pickerOpen]);

  const startHold = () => {
    if (!holdToReact) return;
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      playSound("tick", { volume: 0.4 });
      setPickerOpen(true);
    }, 280);
  };

  const cancelHold = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const toggleReaction = (emoji: string) => {
    playSound("click");
    setReactions((prev) =>
      prev.includes(emoji) ? prev.filter((e) => e !== emoji) : [...prev, emoji],
    );
    setPickerOpen(false);
  };

  return (
    <div
      ref={bubbleRef}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onContextMenu={(e) => {
        if (!holdToReact) return;
        e.preventDefault();
        playSound("tick", { volume: 0.4 });
        setPickerOpen(true);
      }}
      style={{
        borderRadius: `${roundness}px`,
        ...(color ? { backgroundColor: color, color: "#ffffff" } : {}),
      }}
      className={cn(
        "relative w-fit max-w-[84%] px-4 py-3 text-[13px] leading-snug select-none break-words",
        reactions.length > 0 && "mb-2.5",
        !reduced &&
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1.28,0.36,1)] hover:scale-[1.01] active:scale-[0.985]",
        !color && (isOutgoing ? "bg-fg text-canvas" : "border border-border/60 bg-surface text-fg"),
        className,
      )}
    >
      {/* Animated Hold-to-React Picker */}
      <Transition
        show={pickerOpen}
        type={["fade", "scale", "slideUp"]}
        duration={180}
        scale={0.9}
        distance={8}
        origin={isOutgoing ? "bottom right" : "bottom left"}
        className={cn(
          "absolute bottom-[calc(100%+8px)] z-30",
          isOutgoing ? "right-0" : "left-0",
        )}
      >
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="flex items-center gap-1 rounded-full border border-border bg-canvas p-1.5 text-fg shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
        >
          {QUICK_REACTIONS.map((em) => {
            const active = reactions.includes(em);
            return (
              <button
                key={em}
                type="button"
                onClick={() => toggleReaction(em)}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-base transition-transform duration-200 ease-[cubic-bezier(0.22,1.35,0.36,1)] hover:scale-125 active:scale-90 cursor-pointer",
                  active && "scale-115 bg-subtle/90",
                )}
              >
                {em}
              </button>
            );
          })}
          <button
            type="button"
            aria-label="More reactions"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-subtle/70 text-fg-muted transition-transform duration-200 hover:scale-110 hover:text-fg active:scale-90 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </Transition>

      {children}

      {/* Corner Reaction Group (Left for Outgoing, Right for Incoming) */}
      {reactions.length > 0 && (
        <span
          onPointerDown={(e) => e.stopPropagation()}
          className={cn(
            "absolute -bottom-4 z-10",
            isOutgoing ? "left-2" : "right-2",
          )}
        >
          <ChatReactionGroup reactions={reactions} onToggle={toggleReaction} />
        </span>
      )}

      {tail && isOutgoing && (
        <span
          aria-hidden="true"
          style={color ? { backgroundColor: color } : undefined}
          className={cn(
            "pointer-events-none absolute -bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full",
            !color && "bg-fg",
          )}
        />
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

export function ChatReactionGroup({
  reactions,
  onToggle,
  className,
}: {
  reactions: string[];
  onToggle?: (emoji: string) => void;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const isSingle = reactions.length === 1;

  return (
    <div
      className={cn(
        "inline-flex h-7 items-center justify-center border border-border bg-canvas shadow-[0_2px_8px_rgba(0,0,0,0.12)]",
        !reduced && "transition-all duration-300 ease-[cubic-bezier(0.22,1.28,0.36,1)]",
        isSingle ? "w-7 rounded-full px-0" : "gap-1 rounded-full px-2",
        className,
      )}
    >
      {reactions.map((em) => (
        <button
          key={em}
          type="button"
          onClick={() => onToggle?.(em)}
          className={cn(
            "flex items-center justify-center text-xs leading-none cursor-pointer",
            !reduced &&
              "transition-transform duration-200 ease-[cubic-bezier(0.22,1.35,0.36,1)] hover:scale-125 active:scale-90",
          )}
        >
          {em}
        </button>
      ))}
    </div>
  );
}

export { VoicePill, type VoicePillProps } from "@/components/kit/voice-pill/VoicePill";

// Clean aliases
export const Message = ChatMessage;
export const MessageAvatar = ChatMessageAvatar;
export const MessageContent = ChatBubble;
export const MessageTimestamp = ChatMessageTimestamp;
export const ChatVoiceBubble = VoicePill;
export const VoiceMessage = VoicePill;
