"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  MessageCircle,
} from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import { VoicePill } from "@/components/kit/voice-pill";
import { useTheme } from "@/components/providers/theme";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { playSound } from "@/lib/sound-engine";
import {
  ChatBubble,
  ChatComposer,
  ChatList,
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageText,
  ChatterCallScreen,
  ChatterInboxScreen,
  ChatterThreadScreen,
} from "@/site/explore/chatter";
import { getExploreKit, LIKED_KITS_KEY } from "@/site/explore/kits";

const USED_COMPONENTS = [
  "ChatMessage",
  "ChatBubble",
  "VoicePill",
  "ChatComposer",
  "ChatList",
  "AvatarProfile",
  "WavyChips",
  "FluidButton",
  "Tabs",
];

export default function UiKitDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "chatter";
  const kit = getExploreKit(slug);
  const { theme } = useTheme();

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LIKED_KITS_KEY);
      if (!raw) return;
      const list = JSON.parse(raw) as unknown;
      if (Array.isArray(list)) {
        setSaved(list.includes(slug));
      }
    } catch {
      // Ignore storage errors
    }
  }, [slug]);

  function toggleSave() {
    playSound("click");
    const next = !saved;
    setSaved(next);
    try {
      const raw = window.localStorage.getItem(LIKED_KITS_KEY);
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      const set = new Set<string>(
        Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [],
      );
      if (next) set.add(slug);
      else set.delete(slug);
      window.localStorage.setItem(LIKED_KITS_KEY, JSON.stringify([...set]));
    } catch {
      // Ignore storage errors
    }
  }

  if (!kit) {
    return (
      <div
        data-theme={theme}
        className={cn(
          "relative -mt-20 min-h-screen px-6 pb-28 pt-36 transition-colors duration-300",
          theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
        )}
      >
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-6">
          <Text variant="h1" className="text-2xl font-semibold text-fg">
            Kit not found
          </Text>
          <FluidButton asChild material="clear" size="md">
            <Link href="/ui/kit" className="inline-flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Application Kit</span>
            </Link>
          </FluidButton>
        </div>
      </div>
    );
  }

  const screens = [
    {
      id: "chat-thread",
      content: <ChatterThreadScreen className="rounded-none border-0" />,
    },
    {
      id: "chat-list",
      content: <ChatterInboxScreen className="rounded-none border-0" />,
    },
    {
      id: "chat-call",
      content: <ChatterCallScreen className="rounded-none border-0" />,
    },
  ];

  const uiElements = [
    {
      id: "el-composer",
      title: "Chat Composer",
      description: "Wavy expanding input with audio-to-send morph & Liquid Glass.",
      href: "/ui/components/chat-composer",
      node: <ChatComposer placeholder="Ask Deckster" wavy className="w-full" />,
    },
    {
      id: "el-message",
      title: "Message & Reactions",
      description: "Text & voice bubbles with animated hold-to-react picker.",
      href: "/ui/components/chat-message",
      node: (
        <div className="flex w-full flex-col gap-3">
          <ChatMessage from="peer">
            <ChatMessageAvatar name="Alex" online />
            <ChatBubble from="peer" initialReactions={["❤️"]}>
              <ChatMessageText>Please provide more details about your request</ChatMessageText>
            </ChatBubble>
          </ChatMessage>
          <div className="flex justify-end">
            <VoicePill duration="2:19" from="user" />
          </div>
        </div>
      ),
    },
    {
      id: "el-voice-pill",
      title: "Voice Pill",
      description: "Monochrome waveform audio pill—standalone or inside ChatBubble.",
      href: "/ui/components/voice-pill",
      node: (
        <div className="flex w-full max-w-xs flex-col gap-3">
          <VoicePill duration="2:19" from="user" />
          <ChatBubble from="peer" roundness={20}>
            <VoicePill duration="1:42" from="peer" embedded />
          </ChatBubble>
        </div>
      ),
    },
    {
      id: "el-list",
      title: "Chat List",
      description: "Simple conversation row using Avatar, Typography, and timestamp.",
      href: "/ui/components/chat-message",
      node: (
        <div className="w-full space-y-1.5">
          <ChatList
            chat={{
              id: "c1",
              name: "Alex Smith",
              preview: "You sent a voice note · 11:34 am",
              time: "11:34 am",
              unread: true,
            }}
          />
          <ChatList
            chat={{
              id: "c2",
              name: "Maya Lin",
              preview: "I like it! Let's make in another style",
              time: "8:12 pm",
            }}
          />
        </div>
      ),
    },
  ];

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative -mt-20 min-h-screen px-6 pb-28 pt-32 transition-colors duration-300",
        theme === "light" ? "bg-canvas text-fg" : "bg-black text-white",
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/ui" },
            { label: "Application Kit", href: "/ui/kit" },
            { label: kit.title },
          ]}
        />

        {/* App Header */}
        <header className="flex flex-col items-start gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface text-fg shadow-sm">
            <MessageCircle className="h-8 w-8" />
          </div>

          <div>
            <Text
              variant="h1"
              className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
            >
              {kit.title}
            </Text>
            <Text
              variant="lead"
              className="mt-1.5 max-w-xl text-sm font-normal text-fg-muted sm:text-base"
            >
              {kit.subtitle}
            </Text>
          </div>

          {/* Components Used Strip */}
          <div className="flex flex-col gap-1.5 text-xs">
            <div className="text-fg-subtle">Components Used</div>
            <div className="flex flex-wrap items-center gap-1.5">
              {USED_COMPONENTS.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-fg"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Save Action */}
          <div className="flex items-center gap-2.5">
            <FluidButton
              type="button"
              material={saved ? "tinted" : "clear"}
              color={saved ? "#ec4899" : undefined}
              size="md"
              onClick={toggleSave}
            >
              <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap">
                <Heart className={cn("h-4 w-4", saved && "fill-current")} />
                <span>{saved ? "Saved" : "Save"}</span>
              </span>
            </FluidButton>
          </div>
        </header>

        {/* Tabs Bar using Tabs component */}
        <Tabs defaultValue="screens" className="w-full">
          <TabsList>
            <TabsTrigger value="screens">Screens</TabsTrigger>
            <TabsTrigger value="elements">UI Elements</TabsTrigger>
          </TabsList>

          <TabsContent value="screens" className="border-0 bg-transparent p-0 pt-6 shadow-none">
            <section className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {screens.map((phone) => (
                <div
                  key={phone.id}
                  className="mx-auto flex aspect-[9/19.5] w-full max-w-[330px] flex-col overflow-hidden rounded-[36px] border-[3px] border-neutral-300/80 dark:border-neutral-700/80"
                >
                  <div className="min-h-0 flex-1 overflow-hidden">
                    {phone.content}
                  </div>
                </div>
              ))}
            </section>
          </TabsContent>

          <TabsContent value="elements" className="border-0 bg-transparent p-0 pt-6 shadow-none">
            <section className="grid grid-cols-1 gap-[4px] rounded-[20px] bg-border/60 p-[4px] md:grid-cols-3 md:auto-rows-[380px]">
              {uiElements.map((el) => (
                <div
                  key={el.id}
                  className="relative flex h-[380px] flex-col justify-between overflow-visible rounded-2xl bg-canvas p-5 transition-colors duration-200 hover:z-20 focus-within:z-20 has-[a:hover]:bg-surface"
                >
                  <div className="mb-4 flex min-h-0 flex-1 items-center justify-center overflow-visible rounded-xl bg-surface/60 p-4">
                    {el.node}
                  </div>
                  <Link
                    href={el.href}
                    onClick={() => playSound("select")}
                    className="group flex items-end justify-between gap-4 pt-2"
                  >
                    <div className="min-w-0">
                      <Text variant="h3" className="truncate text-sm font-normal text-fg">
                        {el.title}
                      </Text>
                      <Text
                        variant="muted"
                        className="mt-0.5 line-clamp-1 text-sm font-light text-fg-subtle"
                      >
                        {el.description}
                      </Text>
                    </div>
                    <ArrowRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg" />
                  </Link>
                </div>
              ))}
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
