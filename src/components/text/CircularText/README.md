# CircularText

Circular text animation for badges, visual accents, and interactive markers.

```tsx
import { CircularText } from "@/components/text/CircularText";

export default function Example() {
  return (
    <CircularText
      text="React Bits * Components * "
      duration={12}
      radius={60}
      className="text-fg"
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | Required | Text rendered around the circular path. |
| `duration` | `number` | `10` | Time for one full rotation, in seconds. |
| `radius` | `number` | `72` | Radius of the circular path in pixels. Use a smaller value in compact previews. |
| `className` | `string` | `undefined` | Classes applied to the root wrapper. |
