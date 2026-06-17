import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `export default function OtpDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Container length={4} />
    </div>
  );
}`;

export const otpInputDoc: ComponentDoc = {
  slug: "input-otp",
  title: "OTP Input",
  description:
    "A row of divided text boxes built for security verification codes. It automatically jumps your cursor forward as you type or moves it backward when you hit backspace.",

  installation: {
    command: "cyan add input-otp",
    manual: [
      "Copy the OTP container component file directly into your local components/ui directory.",
      "Ensure your core design-system tokens for scaling, spacing, and text colors are set up correctly inside your global stylesheet.",
    ],
  },

  usage: {
    importCode: `import Container from "@/components/ui/input-otp/Container";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION MISSING - LEFT BLANK AS REQUESTED */

  examples: [
    {
      id: "container-default",
      title: "Default 4-Digit Layout",
      description: "The standard base configuration generating a four-slot entry layout for regular pin verifications.",
      previewKey: "container-default",
      code: `import Container from "@/components/ui/input-otp/Container";

export default function ContainerDefaultDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Container length={4} />
    </div>
  );
}`,
    },
    {
      id: "container-verification",
      title: "Secure 2FA Verification Card",
      description: "An extended six-slot secure layout wrapped inside an instructional verification interface.",
      previewKey: "container-verification",
      code: `import Container from "@/components/ui/input-otp/Container";

export default function ContainerVerificationDemo() {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex flex-col items-center gap-2 p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xl mx-auto">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2">
          Secure 2FA Verification
        </span>
        <Container length={6} />
        <p className="text-[11px] text-fg-subtle text-center mt-2">
          A secure 6-digit verification token was dispatched to your registered endpoint channel.
        </p>
      </div>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "length",
      type: "number",
      defaultValue: "4",
      description:
        "The total number of single-character text boxes to generate and link together in the verification row.",
    },
  ],
};