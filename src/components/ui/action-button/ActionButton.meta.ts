import type { ComponentMeta } from "@/registry/types";

export const actionButtonMeta: ComponentMeta = {
  "slug": "action-button",
  "title": "Action Button",
  "category": "display",
  "isNew": true,
  "description": "Two glass surfaces share hover and press feedback, pull independently, and join as they draw close. Activate either to run the same action.",
  "installation": {
    "manual": [
      "Copy src/components/ui/action-button and src/lib/GlassEffects.module.css, src/lib/glass-optics.tsx, src/lib/glass-tempo.ts, and src/motion/{wavy.ts,useWavyMotion.ts,WavyMergeGroup.tsx}. Use Cyan’s Tailwind CSS setup."
    ]
  },
  "usage": {
    "importCode": "import { ActionButton } from \"@/components/ui/action-button\";",
    "exampleCode": "<ActionButton\n  onAction={publish}\n  pendingLabel=\"Publishing\"\n  successLabel=\"Published\"\n  errorLabel=\"Try again\"\n>\n  Publish\n</ActionButton>"
  },
  "examples": [
    {
      "id": "default",
      "title": "Deploy",
      "description": "The example simulates a deploy. Start over to replay the animation.",
      "demo": "ActionButtonDefaultPreview",
      "code": "<ActionButton\n  onAction={publish}\n  pendingLabel=\"Publishing\"\n  successLabel=\"Published\"\n  errorLabel=\"Try again\"\n>\n  Publish\n</ActionButton>"
    }
  ],
  "props": [
    {
      "name": "children",
      "type": "ReactNode",
      "description": "Label shown before activation."
    },
    {
      "name": "onAction",
      "type": "() => unknown",
      "description": "Runs on activation. Return a promise for an async operation. Optional when using onClick as the action."
    },
    {
      "name": "onClick",
      "type": "(event: MouseEvent<HTMLButtonElement>) => unknown",
      "description": "Receives the native button click. Return a promise to extend the pending state."
    },
    {
      "name": "pendingLabel",
      "type": "ReactNode",
      "defaultValue": "children",
      "description": "Label shown while the action runs."
    },
    {
      "name": "successLabel",
      "type": "ReactNode",
      "defaultValue": "children",
      "description": "Label shown after success."
    },
    {
      "name": "errorLabel",
      "type": "ReactNode",
      "defaultValue": "children",
      "description": "Label shown after failure. The button remains available for retry."
    },
    {
      "name": "onActionError",
      "type": "(error: unknown) => void",
      "description": "Receives action errors."
    },
    {
      "name": "resetKey",
      "type": "unknown",
      "description": "Change this value to return to idle and discard any pending result or sweep."
    },
    {
      "name": "resetAfter",
      "type": "number",
      "defaultValue": "0",
      "description": "Delay in milliseconds before returning to idle after the success animation. Zero holds the success state."
    },
    {
      "name": "sweep",
      "type": "boolean | SweepOptions",
      "defaultValue": "false",
      "description": "The viewport animation is paused. The optional change callback still runs on success."
    },
    {
      "name": "material",
      "type": "\"clear\" | \"tinted\"",
      "defaultValue": "\"tinted\"",
      "description": "Clear refracts the live backdrop where supported and falls back to frost. Use a background class with tinted glass."
    },
    {
      "name": "size",
      "type": "\"sm\" | \"md\" | \"lg\" | \"xl\"",
      "defaultValue": "\"md\"",
      "description": "Sets the button height to 32, 40, 48, or 64 pixels."
    },
    {
      "name": "icon",
      "type": "ReactNode",
      "defaultValue": "Arrow",
      "description": "Replaces the decorative idle icon."
    },
    {
      "name": "tempo",
      "type": "\"default\" | \"quick\"",
      "defaultValue": "Page default",
      "description": "Sets label changes to 400 or 250 milliseconds. Omit to inherit setGlassTempo."
    },
    {
      "name": "iconPosition",
      "type": "\"start\" | \"end\"",
      "defaultValue": "\"end\"",
      "description": "Positions the separate droplet and the merged state icon."
    },
    {
      "name": "gap",
      "type": "number",
      "defaultValue": "10",
      "description": "Space between the idle pill and droplet in pixels, from 2 to 32."
    },
    {
      "name": "tint",
      "type": "number",
      "defaultValue": "0.6",
      "description": "Dark tint opacity in clear mode, from 0 to 1."
    },
    {
      "name": "color",
      "type": "string",
      "defaultValue": "\"#0041c2\"",
      "description": "CSS color for the tinted surface. A background class or style can also set this color."
    },
    {
      "name": "highlightColor",
      "type": "string",
      "defaultValue": "\"#00bbff\"",
      "description": "CSS tint visible while holding either part, or holding the activation key."
    },
    {
      "name": "refraction",
      "type": "number",
      "defaultValue": "1",
      "description": "Clear rim displacement from 0 to 2 on supported browsers."
    },
    {
      "name": "frost",
      "type": "number",
      "defaultValue": "0",
      "description": "Clear backdrop blur strength, from 0 to 1."
    },
    {
      "name": "reflection",
      "type": "number",
      "defaultValue": "1",
      "description": "Rim light and pointer highlight strength, from 0 to 1."
    },
    {
      "name": "smoothness",
      "type": "number",
      "defaultValue": "0.5",
      "description": "Higher values soften and slow the pointer spring, from 0 to 1."
    },
    {
      "name": "wobble",
      "type": "number",
      "defaultValue": "0.5",
      "description": "Velocity-based stretch during a pull, from 0 to 1."
    },
    {
      "name": "pull",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Hold and drag for springy travel and stretch. A drag skips activation."
    },
    {
      "name": "asChild",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Use a single interactive child as the root and its contents as the idle label."
    },
    {
      "name": "pendingAnnouncement",
      "type": "ReactNode",
      "defaultValue": "pendingLabel",
      "description": "Overrides the live announcement during pending work."
    },
    {
      "name": "focusableWhenDisabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Keeps a disabled control in the tab order and still blocks activation."
    },
    {
      "name": "disabled",
      "type": "boolean",
      "defaultValue": "false",
      "description": "Disables activation."
    }
  ]
};
