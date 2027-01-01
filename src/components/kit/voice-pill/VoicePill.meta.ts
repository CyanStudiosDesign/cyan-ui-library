import type { ComponentMeta } from "@/registry/types";

const importCode = `import { VoiceNote } from "@/components/kit/voice-pill";`;
const exampleCode = `<VoiceNote bars={28} gain={60} bounce={40} corner={28} />`;

export const voicePillMeta: ComponentMeta = {
  slug: "voice-pill",
  title: "Voice Pill",
  category: "blocks",
  isNew: true,
  description:
    "Hold-to-record voice note pill with live speech-shaped waveform bars, slide-left-to-cancel gesture, and playable/scrubbable clip.",
  installation: { command: "cyan ui voice-pill" },
  dependencies: { packages: ["lucide-react", "clsx", "tailwind-merge"] },
  usage: { importCode, exampleCode },
  playground: {
    controls: [
      {
        type: "range",
        name: "bars",
        label: "Bars",
        defaultValue: 28,
        min: 12,
        max: 48,
        step: 2,
      },
      {
        type: "range",
        name: "gain",
        label: "Gain",
        defaultValue: 60,
        min: 0,
        max: 100,
        step: 5,
      },
      {
        type: "range",
        name: "bounce",
        label: "Bounce",
        defaultValue: 40,
        min: 0,
        max: 100,
        step: 5,
      },
      {
        type: "range",
        name: "corner",
        label: "Corner Radius",
        defaultValue: 28,
        min: 0,
        max: 28,
        step: 2,
      },
      {
        type: "select",
        name: "sound",
        label: "Sound",
        defaultValue: "hush",
        options: [
          ["hush", "Hush"],
          ["wave", "Wave"],
          ["flux", "Flux"],
          ["none", "None"],
        ],
      },
    ],
    code: (values, imports) => {
      const bars = Number(values.bars ?? 28);
      const gain = Number(values.gain ?? 60);
      const bounce = Number(values.bounce ?? 40);
      const corner = Number(values.corner ?? 28);
      const sound = values.sound ?? "hush";
      return `${imports}

<VoiceNote
  bars={${bars}}
  gain={${gain}}
  bounce={${bounce}}
  corner={${corner}}
  sound="${sound}"
/>`;
    },
  },
  examples: [
    {
      id: "default",
      title: "Hold to Record",
      description: "Hold the pill to record, slide left to cancel, or release to play and scrub.",
      demo: "DefaultPreview",
      code: exampleCode,
    },
  ],
  props: [
    { name: "bars", type: "number", defaultValue: "28", description: "Number of waveform bars (12–48)." },
    { name: "gain", type: "number", defaultValue: "60", description: "Bar height gain sensitivity (0–100)." },
    { name: "bounce", type: "number", defaultValue: "40", description: "Pill open/close spring overshoot (0–100)." },
    { name: "corner", type: "number", defaultValue: "28", description: "Pill corner radius in pixels (0–28)." },
    { name: "sound", type: '"hush" | "wave" | "flux" | "none"', defaultValue: '"hush"', description: "Sound profile for record, play, and discard actions." },
    { name: "volume", type: "number", defaultValue: "0.2", description: "Component volume multiplier (0–1)." },
  ],
};
