"use client";

import {
  ChatBubble,
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageText,
  ChatMessageTimestamp,
  ChatThread,
  VoicePill,
} from "./ChatMessage";

export function Playground({ values }: { values: Record<string, string> }) {
  const from = (values.from || "peer") as "peer" | "user";
  const roundness = values.roundness ? Number(values.roundness) : 22;
  const color = values.color && values.color.startsWith("#") ? values.color : undefined;
  const tail = values.tail !== "false";
  const holdToReact = values.holdToReact !== "false";

  return (
    <div className="flex w-full max-w-sm flex-col gap-3 p-2">
      <ChatThread>
        <ChatMessage from={from}>
          {from === "peer" && <ChatMessageAvatar name="Alex" color="#0ea5e9" />}
          <div className={from === "user" ? "flex flex-col items-end" : "flex flex-col"}>
            <ChatBubble
              from={from}
              roundness={roundness}
              color={color}
              tail={tail}
              holdToReact={holdToReact}
              initialReactions={["❤️"]}
            >
              <ChatMessageText>
                Hold this message to add or toggle reactions
              </ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from={from} hasAvatar={false} className="mt-2">
              7:55 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>
      </ChatThread>
    </div>
  );
}

export function DefaultPreview() {
  return (
    <div className="w-full max-w-sm">
      <ChatThread>
        <ChatMessage from="peer">
          <ChatMessageAvatar name="Alex" color="#0ea5e9" />
          <div>
            <ChatBubble from="peer" initialReactions={["❤️"]}>
              <ChatMessageText>
                Please provide more details about your request
              </ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from="peer" className="mt-2">
              7:55 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>

        <ChatMessage from="user">
          <div className="flex flex-col items-end">
            <VoicePill duration="2:19" from="user" />
            <ChatMessageTimestamp from="user">7:57 PM</ChatMessageTimestamp>
          </div>
        </ChatMessage>

        <ChatMessage from="user">
          <div className="flex flex-col items-end">
            <ChatBubble from="user" initialReactions={["🔥", "👍"]}>
              <ChatMessageText>I like it! Let&apos;s make in another style</ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from="user" className="mt-2">
              8:12 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>
      </ChatThread>
    </div>
  );
}

export function CustomStylePreview() {
  return (
    <div className="w-full max-w-sm">
      <ChatThread>
        <ChatMessage from="peer">
          <ChatMessageAvatar name="Liam" color="#8b5cf6" />
          <div>
            <ChatBubble
              from="peer"
              roundness={14}
              color="#8b5cf6"
              initialReactions={["✨"]}
            >
              <ChatMessageText>Custom violet bubble with 14px roundness</ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from="peer" className="mt-2">
              9:04 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>

        <ChatMessage from="user">
          <div className="flex flex-col items-end">
            <ChatBubble
              from="user"
              roundness={24}
              color="#0ea5e9"
              initialReactions={["🚀", "❤️", "👏"]}
            >
              <ChatMessageText>Hold any bubble to add more reactions!</ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from="user" className="mt-2">
              9:05 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>
      </ChatThread>
    </div>
  );
}

export function VoiceInBubblePreview() {
  return (
    <div className="w-full max-w-sm">
      <ChatThread>
        <ChatMessage from="peer">
          <ChatMessageAvatar name="Alex" color="#10b981" />
          <div>
            <ChatBubble from="peer" roundness={20} initialReactions={["🔥"]}>
              <ChatMessageText className="mb-2">Listen to this voice note:</ChatMessageText>
              <VoicePill duration="1:42" from="peer" embedded />
            </ChatBubble>
            <ChatMessageTimestamp from="peer" className="mt-2">
              9:10 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>
      </ChatThread>
    </div>
  );
}
