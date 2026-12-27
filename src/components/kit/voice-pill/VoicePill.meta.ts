import type { ComponentMeta } from "@/registry/types";

const importCode = `import { VoicePill } from "@/components/kit/voice-pill";`;
const exampleCode = `<VoicePill duration="2:19" from="user" />`;

export const voicePillMeta: ComponentMeta = {
  slug: "voice-pill",
  title: "Voice Pill",
  category: "blocks",
  isNew: true,
  description:
    "Playable monochrome voice message pill with animated waveform bars that can be used standalone or embedded cleanly inside a ChatBubble.",
  installation: { command: "cyan ui voice-pill" },
  dependencies: { packages: ["lucide-react", "clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "select",
        name: "from",
        label: "From",
        defaultValue: "user",
        options: [
          ["user", "Outgoing (User)"],
          ["peer", "Incoming (Peer)"],
        ],
      },
      { type: "text", name: "duration", label: "Duration", defaultValue: "2:19" },
      { type: "color", name: "color", label: "Color", defaultValue: "" },
    ],
    code: (values, imports) => {
      const props = [
        values.duration && values.duration !== "2:19" ? `duration="${values.duration}"` : 'duration="2:19"',
        values.from && values.from !== "user" ? `from="${values.from}"` : "",
        values.color ? `color="${values.color}"` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${imports}\n\n<VoicePill ${props} />`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Standalone Voice Pills",
      description: "Outgoing and incoming monochrome waveform pills.",
      demo: "DefaultPreview",
      code: exampleCode,
    },
  ],
  props: [
    {
      name: "duration",
      type: "string",
      defaultValue: '"2:19"',
      description: "Formatted duration label shown at the trailing edge.",
    },
    {
      name: "from",
      type: '"user" | "peer" | "assistant"',
      defaultValue: '"user"',
      description: "Controls contrast tokens between outgoing and incoming styles.",
    },
    {
      name: "color",
      type: "string",
      defaultValue: "Theme token",
      description: "Optional custom hex background color.",
    },
    {
      name: "embedded",
      type: "boolean",
      defaultValue: "false",
      description: "Removes outer pill background and padding when nested inside a ChatBubble.",
    },
  ],
};
