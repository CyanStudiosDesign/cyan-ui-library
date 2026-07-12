# RotatingText

Animated rotating text for short phrases, headlines, and compact status copy.

```tsx
import { RotatingText } from "@/components/text/RotatingText";

export default function Example() {
  return (
    <RotatingText
      text={["fast", "polished", "reusable"]}
      stayDuration={1.6}
      rotationDuration={0.42}
      staggerDelay={0.035}
      className="text-primary"
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string[]` | Required | Phrases to rotate through. |
| `stayDuration` | `number` | `1.6` | Time each phrase stays visible, in seconds. |
| `stayDuratiion` | `number` | `undefined` | Compatibility alias for `stayDuration`. |
| `rotationDuration` | `number` | `0.42` | Enter and exit animation duration for each letter, in seconds. |
| `staggerDelay` | `number` | `0.035` | Delay between each letter animation, in seconds. |
| `startWhen` | `boolean` | `true` | Controls whether rotation starts. |
| `loop` | `boolean` | `true` | Restarts from the first phrase after the last phrase. |
| `className` | `string` | `undefined` | Classes applied to the root text wrapper. |
