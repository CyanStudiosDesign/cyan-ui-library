# Password Input

A secure text input field equipped with a show/hide visibility toggle, color-coded password strength indicator bars, and a live validation checklist that updates as you type.

## Installation

```bash
cyan ui password
```

Manual setup:

- Copy the password component file directly into your local components/ui directory.
- Ensure lucide-react is installed in your setup to handle the visibility eye icons and checklist markers.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Password } from "@/components/ui/password";
```

## Usage

```tsx
export default function PasswordDemo() {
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
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `passwordLength` | `number` | `6` | Minimum required character length for password strength validation. |
| `requireLowercase` | `boolean` | `true` | Enforces at least one lowercase letter (`a–z`) in the validation checklist. |
| `requireUppercase` | `boolean` | `true` | Enforces at least one uppercase letter (`A–Z`) in the validation checklist. |
| `requireNumber` | `boolean` | `true` | Enforces at least one numeric digit (`0–9`) in the validation checklist. |
| `requireSpecial` | `boolean` | `true` | Enforces at least one special character in the validation checklist. |

## Accessibility

Provide an accessible name, preserve visible focus, and verify the complete interaction with keyboard and screen-reader navigation. Do not remove built-in roles or state attributes when styling the component.

## Dependencies

- Runtime packages: `lucide-react`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Password.tsx`, `index.ts`

## Examples

- **Default Baseline Credentials:** Standard layout setting a minimum validation baseline attribute threshold of 6 characters.
- **Secure Mid-Length Profile:** Stricter implementation enforcing a 12-character constraint rule ideal for robust profile management setups.
- **High-Security Generator Format:** Maximum complexity tier locking validation to an extended 20-character minimum enforcement constraint layout.

Interactive examples: [Password Input documentation](/docs/component/password).
