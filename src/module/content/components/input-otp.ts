import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Container length={4} />`;

const extendedLengthExampleCode = `<div className="flex flex-col items-center gap-2 p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xl mx-auto">
  <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2">Secure 2FA Verification</span>
  <Container length={6} />
  <p className="text-[11px] text-fg-subtle text-center mt-2">A secure 6-digit verification token was dispatched to your registered endpoint channel.</p>
</div>`;

export const otpInputDoc: ComponentDoc = {
  slug: "input-otp",
  title: "OTP Input",
  description:
    "A split-field numeric token validation row with automated focus shifting, retrogressive backspace tracking, and standalone state registration filters.",

  installation: {
    command: "cyan add otp-input",
    manual: [
      "Copy the OTP container component file into your components/ui directory.",
      "Ensure your core design-system tokens for scale spacing, metrics, and text colors are exposed correctly inside your global sheets.",
    ],
  },

  usage: {
    importCode: `import OtpInput from "@/components/ui/otp-input";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "four-digit-default",
      title: "Standard 4-Digit Row",
      description: "The classic four-slot security configuration designed for standard pin authorizations and low-density verification layouts.",
      previewKey: "otp-four-digit",
      code: defaultExampleCode,
    },
    {
      id: "six-digit-extended",
      title: "Extended 6-Digit Verification",
      description: "Scales out field array lengths dynamically via numeric properties to adapt smoothly onto high-security two-factor (2FA) verification screens.",
      previewKey: "otp-six-digit",
      code: extendedLengthExampleCode,
    },
  ],

  props: [
    {
      name: "length",
      type: "number",
      defaultValue: "4",
      description: "Sets the dimensional length of the state matrix array and governs the exact number of text fields instantiated within the document graph.",
    },
  ],
};