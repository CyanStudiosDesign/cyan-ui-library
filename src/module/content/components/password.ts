import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function PasswordDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Create Account Credentials
        </span>
        <Password passwordLength={6} />
      </div>
    </div>
  );
}`;

export const passwordDoc: ComponentDoc = {
  slug: "password",
  title: "Password Input",
  description:
    "A secure text input field equipped with a show/hide visibility toggle, color-coded password strength indicator bars, and a live validation checklist that updates as you type.",

  installation: {
    command: "cyan add password",
    manual: [
      "Copy the password component file directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to handle the visibility eye icons and checklist markers.",
    ],
  },

  usage: {
    importCode: `import Password from "@/components/ui/password/Password";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "password-default",
      title: "Default Baseline Credentials",
      description: "Standard layout setting a minimum validation baseline attribute threshold of 6 characters.",
      previewKey: "password-default",
      code: `import Password from "@/components/ui/password/Password";

export default function PasswordDefaultDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Create Account Credentials
        </span>
        <Password passwordLength={6} />
      </div>
    </div>
  );
}`,
    },
    {
      id: "password-medium",
      title: "Secure Mid-Length Profile",
      description: "Stricter implementation enforcing a 12-character constraint rule ideal for robust profile management setups.",
      previewKey: "password-medium",
      code: `import Password from "@/components/ui/password/Password";

export default function PasswordMediumDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Secure Password
        </span>
        <Password passwordLength={12} />
      </div>
    </div>
  );
}`,
    },
    {
      id: "password-strong",
      title: "High-Security Generator Format",
      description: "Maximum complexity tier locking validation to an extended 20-character minimum enforcement constraint layout.",
      previewKey: "password-strong",
      code: `import Password from "@/components/ui/password/Password";

export default function PasswordStrongDemo() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Strong Password Generator
        </span>
        <Password passwordLength={20} />
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "passwordLength",
      type: "number",
      defaultValue: "6",
      description:
        "Sets the native HTML minLength validation attribute on the underlying text field input element.",
    },
  ],
};