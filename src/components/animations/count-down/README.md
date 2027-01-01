# Count Down

A rolling-digit countdown timer with tabular numerals and theme-token styling.

## Installation

```bash
cyan ui count-down
```

## Import

```tsx
import { CountDown } from "@/components/animations/count-down";
```

## Usage

```tsx
<CountDown seconds={3665} />
```

## Examples

```tsx
<CountDown targetDate="2027-12-31T23:59:59Z" showDays />
```

## API

- `seconds` (`number`): Duration in seconds (`3665`).
- `targetDate` (`string | Date`): Target date to count down to.
- `showDays` (`boolean`): Always show days (`false`).
- `autoStart` (`boolean`): Start ticking on mount (`true`).
- `onComplete` (`() => void`): Fires when reaching `0`.

## Accessibility

- Uses `role="timer"` and `tabular-nums` to prevent layout shift.
- Disables rolling transitions under `prefers-reduced-motion: reduce`.

## Dependencies

- `clsx`
- `tailwind-merge`
