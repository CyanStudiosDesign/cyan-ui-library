# CountUp

Accessible count animation for stats, counters, and numeric highlights.

```tsx
import { CountUp } from "@/components/text/CountUp";

export default function Example() {
  return (
    <CountUp
      start={0}
      end={12840}
      delay={0.15}
      duration={2}
      separator=","
      className="text-5xl font-semibold text-fg"
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `start` | `number` | Required | The number shown before the animation starts. |
| `end` | `number` | Required | The number the animation counts toward. |
| `delay` | `number` | `0` | Delay before counting begins, in seconds. |
| `duration` | `number` | `1` | How long the count animation runs, in seconds. |
| `startWhen` | `boolean` | `true` | Controls whether the count starts. Pass an in-view boolean when needed. |
| `separator` | `string` | `","` | Thousands separator used while formatting the number. |
| `seperator` | `string` | `undefined` | Compatibility alias for `separator`. |
| `className` | `string` | `undefined` | Classes applied to the root text wrapper. |
