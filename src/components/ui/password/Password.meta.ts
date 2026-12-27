import type { ComponentMeta } from "@/registry/types";

export const passwordMeta: ComponentMeta = {
  "slug": "password",
  "title": "Password Input",
  "category": "inputs",
  "gridSpan": "2x2",
  "description": "A secure text input field equipped with a show/hide visibility toggle, color-coded password strength indicator bars, and a live validation checklist that updates as you type.",
  "installation": {
    "command": "cyan ui password",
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
  "playground": {
    "controls": [
      {
        "type": "range",
        "name": "passwordLength",
        "label": "Min Length",
        "defaultValue": 6,
        "min": 4,
        "max": 20,
        "step": 1
      },
      {
        "type": "boolean",
        "name": "requireLowercase",
        "label": "Require Lowercase",
        "defaultValue": true
      },
      {
        "type": "boolean",
        "name": "requireUppercase",
        "label": "Require Uppercase",
        "defaultValue": true
      },
      {
        "type": "boolean",
        "name": "requireNumber",
        "label": "Require Number",
        "defaultValue": true
      },
      {
        "type": "boolean",
        "name": "requireSpecial",
        "label": "Require Special",
        "defaultValue": true
      }
    ],
    "code": (values, importCode) => {
      const props = [
        values.passwordLength !== "6"
          ? `passwordLength={${values.passwordLength}}`
          : "",
        values.requireLowercase === "false" ? "requireLowercase={false}" : "",
        values.requireUppercase === "false" ? "requireUppercase={false}" : "",
        values.requireNumber === "false" ? "requireNumber={false}" : "",
        values.requireSpecial === "false" ? "requireSpecial={false}" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `${importCode}\n\n<Password${props ? ` ${props}` : ""} />`;
    }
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
      "description": "Minimum required character length for password strength validation."
    },
    {
      "name": "requireLowercase",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enforces at least one lowercase letter (a–z) in the validation checklist."
    },
    {
      "name": "requireUppercase",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enforces at least one uppercase letter (A–Z) in the validation checklist."
    },
    {
      "name": "requireNumber",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enforces at least one numeric digit (0–9) in the validation checklist."
    },
    {
      "name": "requireSpecial",
      "type": "boolean",
      "defaultValue": "true",
      "description": "Enforces at least one special character in the validation checklist."
    }
  ]
};
