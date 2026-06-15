import type { ComponentDoc } from "@/module/types/component-doc";

const defaultExampleCode = `<Timeline>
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
</Timeline>`;

export const timelineDoc: ComponentDoc = {
  slug: "timeline",
  title: "Timeline",
  description:
    "A clean, vertical chronological logging system that pairs sequence milestone details with continuous graphical track connectors.",

  installation: {
    command: "cyan add timeline",
    manual: [
      "Copy the timeline and timeline-item sub-files into your components/ui directory.",
      "Verify that your layout handles vertical bounding gutters so track paths connect cleanly between rows.",
    ],
  },

  usage: {
    importCode: `import { Timeline, TimelineItem } from "@/components/ui/timeline";`,
    exampleCode: defaultExampleCode,
  },

  examples: [
    {
      id: "chronological-feed",
      title: "Chronological Progression Feed",
      description: "A standard stacked log mapping historical project steps alongside vertical track borders and solid alignment nodes.",
      previewKey: "timeline-basic",
      code: defaultExampleCode,
    },
  ],

  composition: {
  name: "Timeline",
  children: [
    { name: "TimelineItem" },
    { name: "TimelineItem" },
    { name: "TimelineItem" },
  ],
},

  props: [
    {
      name: "Timeline.children",
      type: "React.ReactNode",
      description: "Accepts compound structural child instances, typically an ordered sequence list of individual TimelineItem primitives.",
    },
    {
      name: "TimelineItem.title",
      type: "string",
      description: "The primary descriptive string header printed at the top of the context content block cluster.",
    },
    {
      name: "TimelineItem.date",
      type: "string",
      description: "Supporting chronological context string info highlighting explicit occurrence dates or active periods.",
    },
    {
      name: "TimelineItem.description",
      type: "string",
      description: "Detailed informational body text copy clarifying the specific operational scope or event criteria.",
    },
  ],
};