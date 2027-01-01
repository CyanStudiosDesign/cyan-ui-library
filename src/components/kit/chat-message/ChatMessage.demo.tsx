"use client";

import {
  ChatBubble,
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageText,
  ChatMessageTimestamp,
  ChatThread,
} from "./ChatMessage";

export function Playground({ values }: { values: Record<string, string> }) {
  const from = (values.from || "peer") as "peer" | "user";
  const roundness = values.roundness ? Number(values.roundness) : 22;
  const color = values.color && values.color.startsWith("#") ? values.color : undefined;
  const tail = values.tail !== "false";
  const reactable = values.reactable !== "false";
  const reactionSet = values.set || "Work";

  return (
    <div className="flex w-full max-w-sm flex-col p-2">
      <ChatThread>
        <ChatMessage from={from}>
          {from === "peer" && <ChatMessageAvatar name="Alex" color="#0ea5e9" />}
          <div className={from === "user" ? "flex flex-col items-end" : "flex flex-col"}>
            <ChatBubble
              from={from}
              roundness={roundness}
              color={color}
              tail={tail}
              reactable={reactable}
              reactionSet={reactionSet}
              initialReactions={[
                { e: "🚀", n: 3 },
                { e: "🔥", n: 2 },
              ]}
            >
              <ChatMessageText>
                Shipped the new onboarding flow
              </ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from={from} hasAvatar={false} className="mt-1">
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
            <ChatBubble
              from="peer"
              initialReactions={[
                { e: "🚀", n: 3 },
                { e: "🔥", n: 2 },
              ]}
            >
              <ChatMessageText>
                Shipped the new onboarding flow
              </ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from="peer" className="mt-1">
              7:55 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>

        <ChatMessage from="user">
          <div className="flex flex-col items-end">
            <ChatBubble
              from="user"
              initialReactions={[{ e: "👍", n: 1, mine: true }]}
            >
              <ChatMessageText>
                Looks super clean!
              </ChatMessageText>
            </ChatBubble>
            <ChatMessageTimestamp from="user" className="mt-1">
              7:56 PM
            </ChatMessageTimestamp>
          </div>
        </ChatMessage>
      </ChatThread>
    </div>
  );
}
