import type { ComponentMeta } from "@/registry/types";

const importCode = `import {
  ChatThread,
  ChatMessage,
  ChatMessageAvatar,
  ChatBubble,
  ChatMessageText,
  ChatMessageTimestamp,
} from "@/components/kit/chat-message";`;

const exampleCode = `<ChatThread>
  <ChatMessage from="peer">
    <ChatMessageAvatar name="Alex" />
    <ChatBubble
      from="peer"
      initialReactions={[{ e: "🚀", n: 3 }, { e: "🔥", n: 2 }]}
    >
      <ChatMessageText>Shipped the new onboarding flow</ChatMessageText>
    </ChatBubble>
  </ChatMessage>
</ChatThread>`;

export const chatMessageMeta: ComponentMeta = {
  slug: "chat-message",
  title: "Message & Reactions",
  category: "blocks",
  isNew: true,
  description:
    "Composable chat message system where any ChatBubble morphs into an emoji reaction picker, flies picked reactions down to rolling-count chips, and supports custom roundness and colors.",
  installation: { command: "cyan ui chat-message" },
  dependencies: { packages: ["lucide-react", "clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "from",
        label: "From",
        defaultValue: "peer",
        options: [
          ["peer", "Incoming (Peer)"],
          ["user", "Outgoing (User)"],
        ],
      },
      {
        type: "select",
        name: "set",
        label: "Reaction Set",
        defaultValue: "Work",
        options: [
          ["Work", "Work"],
          ["Classic", "Classic"],
          ["Hearts", "Hearts"],
        ],
      },
      {
        type: "range",
        name: "roundness",
        label: "Roundness (px)",
        defaultValue: 22,
        min: 0,
        max: 32,
        step: 2,
      },
      {
        type: "color",
        name: "color",
        label: "Bubble Color",
        defaultValue: "#0ea5e9",
      },
      { type: "boolean", name: "reactable", label: "Reactable", defaultValue: true },
      { type: "boolean", name: "tail", label: "Tail", defaultValue: true },
    ],
    code: (values, imports) => {
      const from = values.from || "peer";
      const props = [
        `from="${from}"`,
        values.set && values.set !== "Work" ? `reactionSet="${values.set}"` : "",
        values.roundness && values.roundness !== "22" ? `roundness={${values.roundness}}` : "",
        values.color ? `color="${values.color}"` : "",
        values.reactable === "false" ? "reactable={false}" : "",
        values.tail === "false" ? "tail={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${imports}\n\n<ChatMessage from="${from}">\n  <ChatBubble ${props}>\n    <ChatMessageText>Shipped the new onboarding flow</ChatMessageText>\n  </ChatBubble>\n</ChatMessage>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Message & Morphing Reactions",
      description:
        "Click the + button under any message to morph the bubble into the emoji picker, fly a reaction down to its chip, and roll the count.",
      demo: "DefaultPreview",
      code: exampleCode,
    },
  ],
  props: [
    { name: "from", type: '"user" | "peer" | "assistant"', defaultValue: '"peer"', description: "Controls alignment and contrast tokens." },
    { name: "roundness", type: "number", defaultValue: "22", description: "Border radius in px when showing message content." },
    { name: "color", type: "string", defaultValue: "Theme token", description: "Optional custom hex background color." },
    { name: "reactable", type: "boolean", defaultValue: "true", description: "Enables the morphing emoji reaction picker and chips." },
    { name: "reactionSet", type: '"Work" | "Classic" | "Hearts"', defaultValue: '"Work"', description: "Preset emoji collection shown in the picker." },
    { name: "magnify", type: "number", defaultValue: "50", description: "Hover magnification strength in the picker (0–100)." },
    { name: "tail", type: "boolean", defaultValue: "true", description: "Shows the small trailing dot on outgoing bubbles." },
  ],
};
