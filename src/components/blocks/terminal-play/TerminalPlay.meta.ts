import type { ComponentMeta } from "@/registry/types";

export const terminalPlayMeta: ComponentMeta = {
  "slug": "terminal-play",
  "title": "TerminalPlay",
  "category": "blocks",
  "isNew": true,
  "gridSpan": "2x2",
  "description": "Replay a scripted terminal session with typed commands, output, spinners, and progress.",
  "installation": {
    "manual": [
      "Copy src/components/blocks/terminal-play and use Cyan’s Tailwind CSS setup."
    ]
  },
  "usage": {
    "importCode": "import { TerminalPlay } from \"@/components/blocks/terminal-play\";",
    "exampleCode": "<TerminalPlay\n  script={[\n    { type: \"command\", text: \"npm run build\" },\n    { type: \"output\", lines: [\"[success]Build complete[/]\"] },\n  ]}\n  loop={false}\n/>"
  },
  "examples": [
    {
      "id": "default",
      "title": "Default preview",
      "demo": "TerminalPlayDefaultPreview",
      "code": "<TerminalPlay\n  script={[\n    { type: \"command\", text: \"npm run build\" },\n    { type: \"output\", lines: [\"[success]Build complete[/]\"] },\n  ]}\n  loop={false}\n/>"
    }
  ],
  "props": [
    {
      "name": "script",
      "type": "TerminalStep[]",
      "defaultValue": "DEFAULT_SCRIPT",
      "description": "Command, output, spinner, progress, pause, and clear steps."
    },
    {
      "name": "title",
      "type": "string",
      "defaultValue": "\"my-app — zsh\"",
      "description": "Window title and accessible name."
    },
    {
      "name": "prompt",
      "type": "string",
      "defaultValue": "\"❯\"",
      "description": "Prompt character."
    },
    {
      "name": "directory",
      "type": "string",
      "defaultValue": "\"~\"",
      "description": "Starting directory label."
    },
    {
      "name": "chrome",
      "type": "\"window\" | \"minimal\" | \"none\"",
      "defaultValue": "\"window\"",
      "description": "Header style."
    },
    {
      "name": "frame",
      "type": "\"solid\" | \"inset\"",
      "defaultValue": "\"inset\"",
      "description": "Frame style."
    },
    {
      "name": "dots",
      "type": "\"mono\" | \"color\"",
      "defaultValue": "\"mono\"",
      "description": "Window dot style."
    },
    {
      "name": "theme",
      "type": "\"auto\" | \"light\" | \"dark\"",
      "defaultValue": "\"auto\"",
      "description": "Color scheme."
    },
    {
      "name": "accentColor",
      "type": "string",
      "defaultValue": "Theme palette",
      "description": "Accent override."
    },
    {
      "name": "windowColor",
      "type": "string",
      "defaultValue": "Theme palette",
      "description": "Background override."
    },
    {
      "name": "textColor",
      "type": "string",
      "defaultValue": "Theme palette",
      "description": "Text color override."
    },
    {
      "name": "fontFamily",
      "type": "string",
      "defaultValue": "Monospace",
      "description": "Font override."
    },
    {
      "name": "fontSize",
      "type": "number",
      "defaultValue": "13",
      "description": "Font size in pixels."
    },
    {
      "name": "lineHeight",
      "type": "number",
      "defaultValue": "1.7",
      "description": "Line-height multiplier."
    },
    {
      "name": "height",
      "type": "number | string",
      "defaultValue": "360",
      "description": "Height in pixels or a CSS length."
    },
    {
      "name": "radius",
      "type": "number",
      "defaultValue": "16",
      "description": "Corner radius in pixels."
    },
    {
      "name": "typingSpeed",
      "type": "number",
      "defaultValue": "26",
      "description": "Typing speed in characters per second."
    },
    {
      "name": "variance",
      "type": "number",
      "defaultValue": "0.5",
      "description": "Variation in typing cadence."
    },
    {
      "name": "lineDelay",
      "type": "number",
      "defaultValue": "70",
      "description": "Default delay between output lines, in milliseconds."
    },
    {
      "name": "startDelay",
      "type": "number",
      "defaultValue": "700",
      "description": "Delay before playback, in milliseconds."
    },
    {
      "name": "hold",
      "type": "number",
      "defaultValue": "3200",
      "description": "Delay before looping, in milliseconds."
    },
    {
      "name": "loop",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Repeat the script."
    },
    {
      "name": "autoplay",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Start playback automatically."
    },
    {
      "name": "cursor",
      "type": "\"block\" | \"bar\" | \"underline\"",
      "defaultValue": "\"block\"",
      "description": "Caret shape."
    },
    {
      "name": "copyable",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Show command copy controls."
    },
    {
      "name": "interactive",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enable click or Enter to advance."
    },
    {
      "name": "onComplete",
      "type": "() => void",
      "description": "Runs after the script completes."
    },
    {
      "name": "className",
      "type": "string",
      "description": "Root classes."
    },
    {
      "name": "style",
      "type": "CSSProperties",
      "description": "Root inline styles."
    }
  ]
};
