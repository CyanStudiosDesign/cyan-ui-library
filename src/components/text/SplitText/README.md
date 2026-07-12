# TextSplit

Accessible split-text animation for short headings, labels, and hero copy.

```tsx
import { TextSplit } from "@/components/text/SplitText";

export default function Example() {
  return (
    <TextSplit
      text="Animate text with a smooth stagger"
      splitType="chars"
      direction="up"
      duration={0.45}
      staggerDelay={0.075}
      className="text-2xl font-semibold text-fg"
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | Required | Text to split and animate. |
| `splitType` | `"chars" \| "words" \| "lines"` | `"chars"` | Split by characters, whole words, or newline-delimited lines. |
| `mode` | `"chars" \| "words" \| "lines"` | `undefined` | Compatibility alias for `splitType`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "none"` | `"up"` | Entrance direction. |
| `from` | `{ opacity?: number; x?: number \| string; y?: number \| string; scale?: number; filter?: string }` | Direction preset | Custom starting visual state. |
| `to` | `{ opacity?: number; x?: number \| string; y?: number \| string; scale?: number; filter?: string }` | Visible state | Custom ending visual state. |
| `startWhen` | `boolean` | `true` | Controls whether the animation starts. Pass an in-view boolean when needed. |
| `delay` | `number` | `0` | Initial delay in seconds. |
| `duration` | `number` | `0.7` | Duration of each animated part, in seconds. |
| `staggerDelay` | `number` | `auto` | Delay between each animated character, word, or line, in seconds. |
| `className` | `string` | `undefined` | Classes applied to the root text wrapper. |

The visual split spans are hidden from assistive technology and the full text is exposed once for screen readers.
