import type { ComponentMeta } from "@/registry/types";

const importCode = `import {
  ChatThread,
  ChatMessage,
  ChatMessageAvatar,
  ChatBubble,
  ChatMessageText,
  VoicePill,
  ChatMessageTimestamp,
} from "@/components/kit/chat-message";`;

const exampleCode = `<ChatThread>
  <ChatMessage from="peer">
    <ChatMessageAvatar name="Alex" />
    <ChatBubble from="peer" initialReactions={["❤️"]}>
      <ChatMessageText>Please provide more details about your request</ChatMessageText>
    </ChatBubble>
  </ChatMessage>
  <ChatMessage from="user">
    <VoicePill duration="2:19" from="user" />
  </ChatMessage>
</ChatThread>`;

export const chatMessageMeta: ComponentMeta = {
  slug: "chat-message",
  title: "Message & Reactions",
  category: "blocks",
  isNew: true,
  description:
    "General-purpose tactile chat message and voice bubble component with animated hold-to-react picker, expanding circular-to-pill reactions, numeric roundness, and hex color.",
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
      { type: "boolean", name: "tail", label: "Tail", defaultValue: true },
      { type: "boolean", name: "holdToReact", label: "Hold to React", defaultValue: true },
    ],
    code: (values, imports) => {
      const from = values.from || "peer";
      const props = [
        `from="${from}"`,
        values.roundness && values.roundness !== "22" ? `roundness={${values.roundness}}` : "",
        values.color ? `color="${values.color}"` : "",
        values.tail === "false" ? "tail={false}" : "",
        values.holdToReact === "false" ? "holdToReact={false}" : "",
        `initialReactions={["❤️"]}`,
      ]
        .filter(Boolean)
        .join(" ");
      return `${imports}\n\n<ChatMessage from="${from}">\n  <ChatBubble ${props}>\n    <ChatMessageText>Hold this message to add or toggle reactions</ChatMessageText>\n  </ChatBubble>\n</ChatMessage>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Text, Voice & Hold-to-React",
      description:
        "Incoming right-corner reaction, outgoing left-corner expanding reactions, and playable voice bubble. Press and hold any bubble to react.",
      demo: "DefaultPreview",
      code: exampleCode,
    },
    {
      id: "custom-style",
      title: "Custom Hex Color & Roundness",
      description: "Numeric border-radius and custom hex bubble colors with multi-reaction pills.",
      demo: "CustomStylePreview",
      code: `<ChatBubble from="user" roundness={24} color="#0ea5e9" initialReactions={["🚀", "❤️", "👏"]}>\n  <ChatMessageText>Hold any bubble to add more reactions!</ChatMessageText>\n</ChatBubble>`,
    },
    {
      id: "voice-in-bubble",
      title: "VoicePill Inside ChatBubble",
      description: "ChatBubble acts as a generic holder for text, VoicePill, images, or any custom component.",
      demo: "VoiceInBubblePreview",
      code: `<ChatBubble from="peer" roundness={20}>\n  <ChatMessageText>Listen to this voice note:</ChatMessageText>\n  <VoicePill duration="1:42" from="peer" />\n</ChatBubble>`,
    },
  ],
  composition: {
    name: "ChatThread",
    children: [
      {
        name: "ChatMessage",
        children: [
          { name: "ChatMessageAvatar" },
          {
            name: "ChatBubble (generic holder: text, VoicePill, Image, or any component)",
            children: [
              { name: "ChatMessageText | VoicePill | CustomContent" },
              { name: "ChatReactionGroup" },
            ],
          },
          { name: "ChatMessageTimestamp" },
        ],
      },
    ],
  },
  props: [
    {
      name: "from",
      type: '"user" | "peer" | "assistant"',
      defaultValue: '"peer"',
      description: "Controls alignment, reaction corner (left for user, right for peer), and theme colors.",
    },
    {
      name: "roundness",
      type: "number",
      defaultValue: "22",
      description: "Border radius of the chat bubble in pixels.",
    },
    {
      name: "color",
      type: "string",
      defaultValue: "Theme token",
      description: "Custom hex background color for the bubble or voice pill.",
    },
    {
      name: "initialReactions",
      type: "string[]",
      defaultValue: "[]",
      description: "Initial emoji reactions; single renders circular, multiple expands into a pill.",
    },
    {
      name: "holdToReact",
      type: "boolean",
      defaultValue: "true",
      description: "Enables animated press-and-hold reaction picker with + more emojis.",
    },
    {
      name: "tail",
      type: "boolean",
      defaultValue: "true",
      description: "Renders the subtle corner speech tail on outgoing bubbles.",
    },
  ],
};
