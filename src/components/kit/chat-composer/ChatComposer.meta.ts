import type { ComponentMeta } from "@/registry/types";

const importCode = `import {
  ChatComposer,
  ChatComposerAttachButton,
  ChatComposerActionButton,
} from "@/components/kit/chat-composer";`;

const exampleCode = `<ChatComposer
  placeholder="Ask Deckster"
  wavy
  liquid
  onSend={(message) => console.log(message)}
/>`;

export const chatComposerMeta: ComponentMeta = {
  slug: "chat-composer",
  title: "Chat Composer",
  category: "blocks",
  isNew: true,
  description:
    "Composable chat input bar with detached attach button, audio-to-send morphing action, wavy expansion, and optional Liquid Glass refraction.",
  installation: { command: "cyan ui chat-composer" },
  dependencies: { packages: ["lucide-react", "clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      { type: "boolean", name: "wavy", label: "Wavy Expansion", defaultValue: true },
      { type: "boolean", name: "liquid", label: "Liquid Glass", defaultValue: false },
      { type: "boolean", name: "showAttach", label: "Attach Button", defaultValue: true },
      { type: "text", name: "placeholder", label: "Placeholder", defaultValue: "Ask Deckster" },
    ],
    code: (values, imports) => {
      const props = [
        values.placeholder && values.placeholder !== "Ask anything"
          ? `placeholder="${values.placeholder}"`
          : "",
        values.wavy === "false" ? "wavy={false}" : "wavy",
        values.liquid === "true" ? "liquid" : "",
        values.showAttach === "false" ? "showAttach={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${imports}\n\n<ChatComposer ${props} />`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Default Chat Composer",
      description: "Audio waveform button morphs into Send as soon as you start typing.",
      demo: "DefaultPreview",
      code: exampleCode,
    },
  ],
  props: [
    {
      name: "wavy",
      type: "boolean",
      defaultValue: "true",
      description: "Enables wavy spring expansion on focus/multiline and tactile button bounce.",
    },
    {
      name: "liquid",
      type: "boolean",
      defaultValue: "false",
      description: "Applies Cyan Liquid Glass refraction to the attach button and input pill.",
    },
    {
      name: "showAttach",
      type: "boolean",
      defaultValue: "true",
      description: "Shows the detached circular + attach button on the left.",
    },
    {
      name: "placeholder",
      type: "string",
      defaultValue: '"Ask anything"',
      description: "Placeholder text inside the auto-growing textarea.",
    },
    {
      name: "actionsSlot",
      type: "ReactNode",
      description: "Custom inline controls rendered before the audio/send button.",
    },
    {
      name: "footerSlot",
      type: "ReactNode",
      description: "Optional bottom bar rendered inside the composer container.",
    },
    {
      name: "onSend",
      type: "(value: string) => void",
      description: "Called when the user submits a non-empty message.",
    },
    {
      name: "onVoiceClick",
      type: "() => void",
      description: "Called when the audio waveform button is clicked while input is empty.",
    },
  ],
};
