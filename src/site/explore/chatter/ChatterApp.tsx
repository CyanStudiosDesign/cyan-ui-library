"use client";

import React, { useState } from "react";
import { Edit, MessageCircle, MoreHorizontal, Search } from "lucide-react";
import { AvatarProfile } from "@/components/ui/avatar";
import { WavyChips } from "@/components/ui/wavy-chips";
import { cn } from "@/lib/cn";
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

const CHATS: ChatThreadPreview[] = [
  {
    id: "alex",
    name: "Alex Smith",
    preview: "You sent a voice note · 11:34 am",
    time: "11:34 am",
    activeAgo: "14m",
    color: "#10b981",
    unread: true,
  },
  {
    id: "maya",
    name: "Maya Lin",
    preview: "I like it! Let's make in another style",
    time: "8:12 pm",
    online: true,
    color: "#ec4899",
  },
  {
    id: "design",
    name: "Design Systems",
    preview: "Liam: Uploaded the new glass tokens",
    time: "Yesterday",
    color: "#8b5cf6",
    unread: true,
  },
];

interface LiveMsg {
  id: string;
  from: "user" | "peer";
  text?: string;
  voice?: string;
  time: string;
  reaction?: string;
}

const INITIAL_MESSAGES: LiveMsg[] = [
  {
    id: "m1",
    from: "peer",
    text: "Please provide more details about your request",
    time: "7:55 PM",
    reaction: "❤️",
  },
  {
    id: "m2",
    from: "user",
    voice: "2:19",
    time: "7:57 PM",
  },
  {
    id: "m3",
    from: "user",
    text: "I like it! Let's make in another style",
    time: "8:12 PM",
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
      <div className="flex items-center justify-between px-4 pt-4">
        <span className="text-lg font-medium tracking-tight text-fg">chatter</span>
        <button
          type="button"
          aria-label="New message"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-fg transition-transform hover:scale-105 active:scale-95"
        >
          <Edit className="h-4 w-4" />
        </button>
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
      {/* Simple Nav Heading */}
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <AvatarProfile
            imageUrl=""
            imageAlt={contact.name}
            fallbackText={contact.name
              .split(" ")
              .map((p) => p[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
            className="h-8 w-8 text-[11px]"
          />
          <span className="text-sm font-medium text-fg">{contact.name}</span>
        </div>
        <button
          type="button"
          aria-label="Thread options"
          className="flex h-8 w-8 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-subtle hover:text-fg cursor-pointer"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3.5 py-4">
        <ChatThread>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} from={msg.from}>
              {msg.from === "peer" && (
                <ChatMessageAvatar name={contact.name} color={contact.color} />
              )}
              <div className={cn("flex min-w-0 flex-col", msg.from === "user" && "items-end")}>
                {msg.voice ? (
                  <ChatVoiceBubble duration={msg.voice} from={msg.from} />
                ) : (
                  <ChatBubble
                    from={msg.from}
                    tail={msg.from === "user"}
                    initialReactions={msg.reaction ? [msg.reaction] : []}
                  >
                    {msg.text && <ChatMessageText>{msg.text}</ChatMessageText>}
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

      <ChatComposer
        onSend={appendMessage}
        onQuickLike={() => appendMessage("👍")}
      />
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
