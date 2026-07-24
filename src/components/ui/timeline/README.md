# Timeline

A clean vertical tracking layout used to show chronological milestone points, logs, history feeds, or roadmap steps clearly alongside connected visual lines.

## Installation

```bash
cyan add timeline
```

Manual setup:

- Copy the timeline and timeline-item sub-files directly into your local components/ui directory.
- Verify that your layout handles vertical bounding gutters so track paths connect cleanly between rows.

## Import

Named exports are the canonical public API. Compatibility default exports remain available where documented.

```tsx
import { Timeline } from "@/components/ui/timeline";
```

## Usage

```tsx
import { Timeline, TimelineItem } from "@/components/ui/timeline";

export default function TimelineDemo() {
  return (
    <Timeline>
      <TimelineItem
        title="Milestone Initialization"
        date="January 2025"
        description="Established the master structural parameters and theme tokens for the project architecture shell."
      />
      <TimelineItem
        title="Compound System Deployment"
        date="February 2025"
        description="Engineered modular form components and layout primitives into the core library catalog."
      />
      <TimelineItem
        title="Production Node Sync"
        date="March 2025"
        description="Finalized end-to-end integration mapping models and executed production build telemetry."
      />
    </Timeline>
  );
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Timeline.children` | `React.ReactNode` | — | Accepts your sequential arrangement array of individual TimelineItem primitives. |
| `TimelineItem.title` | `string` | — | The primary headline text written at the top of the event description block layer. |
| `TimelineItem.date` | `string` | — | The chronological timing string or period indicator displayed directly under the block header. |
| `TimelineItem.description` | `string` | — | The main paragraph body information detailing what specific action criteria or logs happened at this step. |

## Accessibility

Choose semantic surrounding markup, preserve sufficient color contrast, and provide meaningful labels or alternative text for content placed inside the component.

## Dependencies

- Shared utilities: `cn`
- Runtime packages: `clsx`, `tailwind-merge`
- Peer requirements: `react`, `tailwindcss`
- Source files: `Timeline.tsx`, `TimelineItem.tsx`, `index.ts`

## Examples

- **Chronological Progression Feeds:** Bundled layouts displaying standard chronological milestone logs mapping historical steps alongside connected node lines.

Interactive examples: [Timeline documentation](/docs/component/timeline).
