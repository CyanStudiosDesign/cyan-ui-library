import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<div className="w-full max-w-sm p-6 bg-surface border border-border rounded-xl shadow-sm mx-auto">
  <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
    Create Account Credentials
  </span>
  <Password passwordLength={6} />
</div>`;

export const passwordDoc: ComponentDoc = {
  slug: "password",
  title: "Password Input",
  description:
    "A self-contained secure input field equipped with visibility toggles, multi-segment micro-progress meters, and active regex criteria validation checklists.",

  installation: {
    command: "cyan add password",
    manual: [
      "Copy the password component file into your components/ui directory.",
      "Ensure lucide-react is installed to generate the structural Eye, EyeOff, Check, and X indicators.",
    ],
  },

  usage: {
    importCode: `import Password from "@/components/ui/password";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "strength-indicator",
      title: "Real-time Strength Evaluation",
      description: "A comprehensive account credential form container that dynamically tracks score filters across five individual color-coded score vectors as the user types.",
      previewKey: "password-basic",
      code: defaultExampleCode,
    },
  ],

  props: [
    {
      name: "passwordLength",
      type: "number",
      defaultValue: "6",
      description: "Sets the baseline native HTML minLength attribute on the underlying credential text field component.",
    },
  ],
};