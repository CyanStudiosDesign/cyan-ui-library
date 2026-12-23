import type { ComponentMeta } from "@/registry/types";

export const passwordMeta: ComponentMeta = {
  "slug": "password",
  "title": "Password Input",
  "category": "inputs",
  "description": "A secure text input field equipped with a show/hide visibility toggle, color-coded password strength indicator bars, and a live validation checklist that updates as you type.",
  "installation": {
    "command": "cyan add password",
    "manual": [
      "Copy the password component file directly into your local components/ui directory.",
      "Ensure lucide-react is installed in your setup to handle the visibility eye icons and checklist markers."
    ]
  },
  "dependencies": {
    "packages": [
      "lucide-react"
    ]
  },
  "usage": {
    "importCode": "import { Password } from \"@/components/ui/password\";",
    "exampleCode": "export default function PasswordDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <div className=\"p-6 bg-surface border border-border rounded-xl shadow-sm\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center\">\n          Create Account Credentials\n        </span>\n        <Password passwordLength={6} />\n      </div>\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "password-default",
      "title": "Default Baseline Credentials",
      "description": "Standard layout setting a minimum validation baseline attribute threshold of 6 characters.",
      "demo": "PasswordDefaultPreview",
      "code": "import { Password } from \"@/components/ui/password\";\n\nexport default function PasswordDefaultDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <div className=\"p-6 bg-surface border border-border rounded-xl shadow-sm\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center\">\n          Create Account Credentials\n        </span>\n        <Password passwordLength={6} />\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "password-medium",
      "title": "Secure Mid-Length Profile",
      "description": "Stricter implementation enforcing a 12-character constraint rule ideal for robust profile management setups.",
      "demo": "PasswordMediumPreview",
      "code": "import { Password } from \"@/components/ui/password\";\n\nexport default function PasswordMediumDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <div className=\"p-6 bg-surface border border-border rounded-xl shadow-sm\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center\">\n          Secure Password\n        </span>\n        <Password passwordLength={12} />\n      </div>\n    </div>\n  );\n}"
    },
    {
      "id": "password-strong",
      "title": "High-Security Generator Format",
      "description": "Maximum complexity tier locking validation to an extended 20-character minimum enforcement constraint layout.",
      "demo": "PasswordStrongPreview",
      "code": "import { Password } from \"@/components/ui/password\";\n\nexport default function PasswordStrongDemo() {\n  return (\n    <div className=\"w-full max-w-sm mx-auto\">\n      <div className=\"p-6 bg-surface border border-border rounded-xl shadow-sm\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center\">\n          Strong Password Generator\n        </span>\n        <Password passwordLength={20} />\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "passwordLength",
      "type": "number",
      "defaultValue": "6",
      "description": "Sets the native HTML minLength validation attribute on the underlying text field input element."
    }
  ]
};
