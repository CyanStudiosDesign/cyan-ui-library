import type { ComponentMeta } from "@/registry/types";

export const inputOtpMeta: ComponentMeta = {
  "slug": "input-otp",
  "title": "OTP Input",
  "category": "inputs",
  "description": "A row of divided text boxes built for security verification codes. It automatically jumps your cursor forward as you type or moves it backward when you hit backspace.",
  "installation": {
    "command": "cyan add input-otp",
    "manual": [
      "Copy the OTP container component file directly into your local components/ui directory.",
      "Ensure your core design-system tokens for scaling, spacing, and text colors are set up correctly inside your global stylesheet."
    ]
  },
  "usage": {
    "importCode": "import { InputOTP } from \"@/components/ui/input-otp\";",
    "exampleCode": "export default function OtpDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <InputOTP length={4} />\n    </div>\n  );\n}"
  },
  "examples": [
    {
      "id": "container-default",
      "title": "Default 4-Digit Layout",
      "description": "The standard base configuration generating a four-slot entry layout for regular pin verifications.",
      "demo": "ContainerDefaultPreview",
      "code": "import { InputOTP } from \"@/components/ui/input-otp\";\n\nexport default function ContainerDefaultDemo() {\n  return (\n    <div className=\"w-full flex justify-center mx-auto\">\n      <InputOTP length={4} />\n    </div>\n  );\n}"
    },
    {
      "id": "container-verification",
      "title": "Secure 2FA Verification Card",
      "description": "An extended six-slot secure layout wrapped inside an instructional verification interface.",
      "demo": "ContainerVerificationPreview",
      "code": "import { InputOTP } from \"@/components/ui/input-otp\";\n\nexport default function ContainerVerificationDemo() {\n  return (\n    <div className=\"w-full max-w-xl mx-auto\">\n      <div className=\"flex flex-col items-center gap-2 p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xl mx-auto\">\n        <span className=\"text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2\">\n          Secure 2FA Verification\n        </span>\n        <InputOTP length={6} />\n        <p className=\"text-[11px] text-fg-subtle text-center mt-2\">\n          A secure 6-digit verification token was dispatched to your registered endpoint channel.\n        </p>\n      </div>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "length",
      "type": "number",
      "defaultValue": "4",
      "description": "The total number of single-character text boxes to generate and link together in the verification row."
    }
  ]
};
