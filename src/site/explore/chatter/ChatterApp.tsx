"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Edit,
  Grid3x3,
  MessageCircle,
  Mic,
  MicOff,
  MoreHorizontal,
  PhoneOff,
  Search,
  UserPlus,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
} from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import { AvatarProfile } from "@/components/ui/avatar";
import { WavyChips } from "@/components/ui/wavy-chips";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import {
  ChatComposer,
  ChatList,
  type ChatThreadPreview,
} from "./ChatChrome";
import {
  ChatBubble,
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageText,
  ChatMessageTimestamp,
  ChatThread,
  ChatVoiceBubble,
} from "./Message";

const AVATAR_PHOTOS = [
  "/images/avatars/avatar-1.png",
  "/images/avatars/avatar-2.jpg",
  "/images/avatars/avatar-3.png",
] as const;

const CHATS: ChatThreadPreview[] = [
  {
    id: "alex",
    name: "Alex Smith",
    preview: "Five years ago, we demolished the wall and began our attack on humanity.",
    time: "11:34 am",
    activeAgo: "14m",
    color: "#10b981",
    imageUrl: AVATAR_PHOTOS[0],
    unread: true,
  },
  {
    id: "maya",
    name: "Maya Lin",
    preview: "Are we doing it?! Now?! Right here?!",
    time: "8:12 pm",
    online: true,
    color: "#ec4899",
    imageUrl: AVATAR_PHOTOS[1],
  },
  {
    id: "design",
    name: "Peak Seekers",
    preview: "Are you serious? What are you talking about?",
    time: "Yesterday",
    color: "#8b5cf6",
    imageUrl: AVATAR_PHOTOS[2],
    unread: true,
  },
];

interface LiveMsg {
  id: string;
  from: "user" | "peer";
  text?: string;
  voice?: string;
  images?: string[];
  time: string;
  reaction?: string;
}

const INITIAL_MESSAGES: LiveMsg[] = [
  {
    id: "m1",
    from: "user",
    text: "I'll take a potato chip... AND EAT IT!",
    time: "7:55 PM",
    reaction: "🔥",
  },
  {
    id: "m2",
    from: "peer",
    text: "Hey, you're not gonna eat all those, are you? Give me an apple.",
    time: "7:56 PM",
    reaction: "🍎",
  },
  {
    id: "m3",
    from: "user",
    voice: "2:19",
    time: "7:57 PM",
  },
  {
    id: "m4",
    from: "peer",
    text: "Here's what I created:",
    images: [AVATAR_PHOTOS[1], AVATAR_PHOTOS[2]],
    time: "7:59 PM",
    reaction: "❤️",
  },
  {
    id: "m5",
    from: "user",
    text: "Amazinggg!!",
    time: "8:01 PM",
  },
];

export function ChatterSplashScreen({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-between bg-canvas px-6 py-12 text-fg",
        className,
      )}
    >
      <span />
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-fg text-canvas">
        <MessageCircle className="h-8 w-8 fill-current" />
      </div>
      <div className="text-center">
        <div className="text-[10px] text-fg-subtle">from</div>
        <div className="text-xs font-medium tracking-tight text-fg">
          Cyan Studios
        </div>
      </div>
    </div>
  );
}

export function ChatterInboxScreen({
  onOpenChat,
  className,
}: {
  onOpenChat?: (chat: ChatThreadPreview) => void;
  className?: string;
}) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = CHATS.filter((c) => {
    if (filter === "unread" && !c.unread) return false;
    if (filter === "groups" && c.id !== "design") return false;
    if (query.trim() && !c.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-canvas text-fg",
        className,
      )}
    >
      {/* Colorful Deep Teal Header */}
      <div className="relative overflow-hidden bg-[#0c1e24] px-4 pb-3.5 pt-4 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/15 blur-2xl"
        />
        <div className="relative flex items-center justify-between">
          <span
            style={{ fontFamily: "'Brush Script MT', 'Segoe Script', Georgia, cursive" }}
            className="text-2xl font-semibold italic tracking-tight text-white"
          >
            chatter
          </span>
          <button
            type="button"
            aria-label="New message"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-transform hover:scale-105 hover:bg-white/20 active:scale-95 cursor-pointer"
          >
            <Edit className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-3 flex items-center justify-between">
          <div className="flex items-center">
            {AVATAR_PHOTOS.map((src, idx) => (
              <AvatarProfile
                key={src}
                imageUrl={src}
                imageAlt={`Member ${idx + 1}`}
                fallbackText="CS"
                className={cn(
                  "h-7 w-7 border-2 border-[#0c1e24]",
                  idx > 0 && "-ml-2",
                )}
              />
            ))}
            <span className="-ml-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0c1e24] bg-white/15 text-[10px] font-medium text-white">
              +14
            </span>
          </div>
          <div className="text-right text-[10px]">
            <div className="flex items-center justify-end gap-1 font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Online</span>
            </div>
            <div className="text-white/65">9 People</div>
          </div>
        </div>
      </div>

      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2.5 text-xs text-fg-muted">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search or ask AI"
            className="w-full bg-transparent text-xs text-fg placeholder:text-fg-subtle outline-none focus:outline-none focus-visible:outline-none"
          />
        </div>
      </div>

      <div className="px-4 py-3">
        <WavyChips
          items={[
            { value: "all", label: "All" },
            { value: "unread", label: "Unread" },
            { value: "groups", label: "Groups" },
          ]}
          value={filter}
          onValueChange={setFilter}
        />
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-2">
        {filtered.map((chat) => (
          <ChatList
            key={chat.id}
            chat={chat}
            onClick={() => onOpenChat?.(chat)}
          />
        ))}
      </div>
    </div>
  );
}

export function ChatterThreadScreen({
  contact = CHATS[0],
  className,
}: {
  contact?: ChatThreadPreview;
  onBack?: () => void;
  showIntro?: boolean;
  className?: string;
}) {
  const [messages, setMessages] = useState<LiveMsg[]>(INITIAL_MESSAGES);

  const appendMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        from: "user",
        text,
        time: "Just now",
      },
    ]);
  };

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-canvas text-fg",
        className,
      )}
    >
      {/* Colorful Deep Teal Thread Header */}
      <div className="relative overflow-hidden bg-[#0c1e24] px-4 pb-3.5 pt-4 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full bg-emerald-400/15 blur-2xl"
        />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AvatarProfile
              imageUrl={contact.imageUrl ?? AVATAR_PHOTOS[0]}
              imageAlt={contact.name}
              fallbackText={contact.name
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
              className="h-8 w-8 border border-white/20 text-[11px]"
            />
            <span className="text-sm font-medium text-white">{contact.name}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Start video call"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <Video className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Thread options"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3.5 py-4">
        <ChatThread>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} from={msg.from}>
              {msg.from === "peer" && (
                <ChatMessageAvatar
                  src={contact.imageUrl ?? AVATAR_PHOTOS[0]}
                  name={contact.name}
                  color={contact.color}
                />
              )}
              <div className={cn("flex w-full min-w-0 flex-col", msg.from === "user" && "items-end")}>
                {msg.voice ? (
                  <ChatVoiceBubble duration={msg.voice} from={msg.from} />
                ) : (
                  <ChatBubble
                    from={msg.from}
                    tail={msg.from === "user"}
                    initialReactions={msg.reaction ? [msg.reaction] : []}
                  >
                    {msg.text && <ChatMessageText>{msg.text}</ChatMessageText>}
                    {msg.images && msg.images.length > 0 && (
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        {msg.images.map((src, idx) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={src}
                            src={src}
                            alt={`Attachment ${idx + 1}`}
                            className="h-20 w-full rounded-xl object-cover"
                          />
                        ))}
                      </div>
                    )}
                  </ChatBubble>
                )}
                <ChatMessageTimestamp
                  from={msg.from}
                  hasAvatar={false}
                  className={msg.reaction ? "mt-2" : undefined}
                >
                  {msg.time}
                </ChatMessageTimestamp>
              </div>
            </ChatMessage>
          ))}
        </ChatThread>
      </div>

      <ChatComposer />
    </div>
  );
}

export function ChatterCallScreen({
  contactName = "Alex Smith",
  className,
}: {
  contactName?: string;
  className?: string;
}) {
  const [speaker, setSpeaker] = useState(true);
  const [video, setVideo] = useState(false);
  const [muted, setMuted] = useState(false);
  const [keypad, setKeypad] = useState(false);
  const [ended, setEnded] = useState(false);

  const initials = contactName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const statusText = ended
    ? "Call ended"
    : muted
    ? "Muted · 0:14"
    : "Calling...";

  return (
    <div
      data-call-backdrop
      className={cn(
        "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-[#102931] via-[#1b2b30] to-[#0b191e] text-white",
        className,
      )}
    >
      {/* Soft blurred portrait ambiance behind call screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(56,189,248,0.22),transparent_48%),radial-gradient(circle_at_72%_74%,rgba(16,185,129,0.18),transparent_52%)]"
      />

      {/* Top Call Header */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Minimize call"
            onClick={() => playSound("click")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 cursor-pointer"
          >
            <ChevronDown className="h-5 w-5" />
          </button>
          <span className="text-sm font-medium text-white">{contactName}</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Add participant"
            onClick={() => playSound("click")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Call options"
            onClick={() => playSound("click")}
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 cursor-pointer"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Center Caller Avatar & Status */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <AvatarProfile
          imageUrl={AVATAR_PHOTOS[0]}
          imageAlt={contactName}
          fallbackText={initials}
          className="h-24 w-24 border-2 border-white/25 bg-white/15 text-2xl font-medium text-white shadow-xl"
        />
        <div className="mt-4 text-xl font-semibold tracking-tight text-white">
          {contactName}
        </div>
        <div className="mt-1 text-xs font-normal text-white/75">{statusText}</div>
      </div>

      {/* Bottom Flex of 5 Circular iOS Fluid Buttons */}
      <div className="relative z-10 flex items-center justify-center gap-2.5 px-3 pb-6">
        <FluidButton
          variant="ios"
          material="clear"
          color={speaker ? "#ffffff" : undefined}
          tint={speaker ? 0.85 : 0.22}
          backdrop="[data-call-backdrop]"
          size="lg"
          interaction="drag"
          aria-label="Toggle audio"
          onClick={() => {
            playSound("click");
            setSpeaker((v) => !v);
          }}
          className={cn(
            "!h-12 !w-12 !min-w-12 !rounded-full !px-0 shrink-0",
            speaker ? "!text-neutral-900" : "!text-white",
          )}
        >
          {speaker ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </FluidButton>

        <FluidButton
          variant="ios"
          material="clear"
          color={video ? "#ffffff" : undefined}
          tint={video ? 0.85 : 0.22}
          backdrop="[data-call-backdrop]"
          size="lg"
          interaction="drag"
          aria-label="Toggle FaceTime video"
          onClick={() => {
            playSound("click");
            setVideo((v) => !v);
          }}
          className={cn(
            "!h-12 !w-12 !min-w-12 !rounded-full !px-0 shrink-0",
            video ? "!text-neutral-900" : "!text-white",
          )}
        >
          {video ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
        </FluidButton>

        <FluidButton
          variant="ios"
          material="clear"
          color={muted ? "#ffffff" : undefined}
          tint={muted ? 0.85 : 0.22}
          backdrop="[data-call-backdrop]"
          size="lg"
          interaction="drag"
          aria-label="Toggle mute"
          onClick={() => {
            playSound("click");
            setMuted((v) => !v);
          }}
          className={cn(
            "!h-12 !w-12 !min-w-12 !rounded-full !px-0 shrink-0",
            muted ? "!text-neutral-900" : "!text-white",
          )}
        >
          {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </FluidButton>

        <FluidButton
          variant="ios"
          material="clear"
          color={keypad ? "#ffffff" : undefined}
          tint={keypad ? 0.85 : 0.22}
          backdrop="[data-call-backdrop]"
          size="lg"
          interaction="drag"
          aria-label="Toggle keypad"
          onClick={() => {
            playSound("click");
            setKeypad((v) => !v);
          }}
          className={cn(
            "!h-12 !w-12 !min-w-12 !rounded-full !px-0 shrink-0",
            keypad ? "!text-neutral-900" : "!text-white",
          )}
        >
          <Grid3x3 className="h-5 w-5" />
        </FluidButton>

        <FluidButton
          variant="ios"
          material="tinted"
          color={ended ? "#16a34a" : "#dc2626"}
          backdrop="[data-call-backdrop]"
          size="lg"
          interaction="drag"
          aria-label={ended ? "Redial call" : "End call"}
          onClick={() => {
            playSound("click");
            setEnded((v) => !v);
          }}
          className="!h-12 !w-12 !min-w-12 !rounded-full !px-0 shrink-0 !text-white"
        >
          <PhoneOff className="h-5 w-5" />
        </FluidButton>
      </div>
    </div>
  );
}

export function ChatterSplitScreen({ className }: { className?: string }) {
  const [selected, setSelected] = useState<ChatThreadPreview>(CHATS[0]);

  return (
    <div
      className={cn(
        "grid h-[520px] w-full grid-cols-1 gap-3 md:grid-cols-[280px_1fr]",
        className,
      )}
    >
      <ChatterInboxScreen onOpenChat={setSelected} className="hidden md:flex" />
      <ChatterThreadScreen contact={selected} />
    </div>
  );
}
