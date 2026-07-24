# OTP Input

A row of divided text boxes built for security verification codes. It automatically jumps your cursor forward as you type or moves it backward when you hit backspace.

## Installation

```bash
cyan add input-otp
```

Manual setup:

- Copy the OTP container component file directly into your local components/ui directory.
- Ensure your core design-system tokens for scaling, spacing, and text colors are set up correctly inside your global stylesheet.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { InputOTP } from "@/components/ui/input-otp";
```

## Usage

```tsx
export default function OtpDemo() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <InputOTP length={4} />
    </div>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `4` | The total number of single-character text boxes to generate and link together in the verification row. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Peer requirements: `react`, `tailwindcss`
- Source files: `InputOTP.tsx`, `index.ts`

## Examples

- **Default 4-Digit Layout:** The standard base configuration generating a four-slot entry layout for regular pin verifications.
- **Secure 2FA Verification Card:** An extended six-slot secure layout wrapped inside an instructional verification interface.

Interactive examples: [OTP Input documentation](/docs/component/input-otp).
