import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `import { Timeline, TimelineItem } from "@/components/ui/timeline";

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
}`;

export const timelineDoc: ComponentDoc = {
  slug: "timeline",
  title: "Timeline",
  description:
    "A clean vertical tracking layout used to show chronological milestone points, logs, history feeds, or roadmap steps clearly alongside connected visual lines.",

  installation: {
    command: "cyan add timeline",
    manual: [
      "Copy the timeline and timeline-item sub-files directly into your local components/ui directory.",
      "Verify that your layout handles vertical bounding gutters so track paths connect cleanly between rows.",
    ],
  },

  usage: {
    importCode: `import { Timeline, TimelineItem } from "@/components/ui/timeline";`,
    exampleCode: defaultExampleCode,
  },

  /* COMPOSITION SECTION UNCHANGED */
  composition: {
    name: "Timeline",
    children: [
      { name: "TimelineItem" },
      { name: "TimelineItem" },
      { name: "TimelineItem" },
    ],
  },

  examples: [
    {
      id: "timeline-arrangements",
      title: "Chronological Progression Feeds",
      description: "Bundled layouts displaying standard chronological milestone logs mapping historical steps alongside connected node lines.",
      previewKey: "timeline-variants",
      code: `import { Timeline, TimelineItem } from "@/components/ui/timeline";

export default function TimelineVariantsGroup() {
  return (
    <div className="w-full max-w-md mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Standard Track Feed Status */}
      <Timeline>
        <TimelineItem
          title="Internship Onboarding"
          date="January 2025"
          description="Joined the engineering group and initialized local sandbox terminal systems."
        />
        <TimelineItem
          title="Component Delivery"
          date="February 2025"
          description="Designed and deployed modular compound layout collections into production repositories."
        />
      </Timeline>
    </div>
  );
}`,
    },
  ],

  props: [
    {
      name: "Timeline.children",
      type: "React.ReactNode",
      description: "Accepts your sequential arrangement array of individual TimelineItem primitives.",
    },
    {
      name: "TimelineItem.title",
      type: "string",
      description: "The primary headline text written at the top of the event description block layer.",
    },
    {
      name: "TimelineItem.date",
      type: "string",
      description: "The chronological timing string or period indicator displayed directly under the block header.",
    },
    {
      name: "TimelineItem.description",
      type: "string",
      description: "The main paragraph body information detailing what specific action criteria or logs happened at this step.",
    },
  ],
};