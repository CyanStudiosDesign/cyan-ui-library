import type { ComponentDoc } from "@/registry/types";

const importCode = 'import { ActionButton } from "@/components/ui/action-button";';
const exampleCode = `<ActionButton
  onAction={publish}
  pendingLabel="Publishing"
  successLabel="Published"
  errorLabel="Try again"
>
  Publish
</ActionButton>`;

export const actionButtonDoc: ComponentDoc = {
  slug: "action-button",
  title: "Action Button",
  description: "A glass action button whose arrow merges into the label on press. A pointer-following reflection lights the glass.",
  installation: { manual: ["Copy src/components/ui/action-button plus src/lib/glass-light.ts and src/lib/GlassLight.module.css. Use Cyan’s Tailwind CSS setup."] },
  usage: { importCode, exampleCode },
  examples: [{
    id: "default",
    title: "Deploy",
    description: "The example simulates a deploy. Start over to replay the animation.",
    previewKey: "action-button-default",
    code: exampleCode,
  }],
  props: [
    { name: "children", type: "ReactNode", description: "Label shown before activation." },
    { name: "onAction", type: "() => unknown", description: "Runs on activation. Return a promise for an async operation." },
    { name: "pendingLabel", type: "ReactNode", defaultValue: "children", description: "Label shown while the action runs." },
    { name: "successLabel", type: "ReactNode", defaultValue: "children", description: "Label shown after success." },
    { name: "errorLabel", type: "ReactNode", defaultValue: "children", description: "Label shown after failure. The button remains available for retry." },
    { name: "onActionError", type: "(error: unknown) => void", description: "Receives action errors." },
    { name: "resetKey", type: "unknown", description: "Change this value to return to idle and discard any pending result or sweep." },
    { name: "resetAfter", type: "number", defaultValue: "0", description: "Delay in milliseconds before returning to idle after the success animation. Zero holds the success state." },
    { name: "sweep", type: "boolean | SweepOptions", defaultValue: "false", description: "The viewport animation is paused. The optional change callback still runs on success." },
    { name: "material", type: '"clear" | "tinted"', defaultValue: '"tinted"', description: "Sets the glass finish. Use a background class to tint the surface." },
    { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Sets the button height to 32, 40, or 48 pixels." },
    { name: "icon", type: "ReactNode", defaultValue: "Arrow", description: "Replaces the decorative idle icon." },
    { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables activation." },
  ],
};
