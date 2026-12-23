import type { ComponentMeta } from "@/registry/types";

export const timelineMeta: ComponentMeta = {
  "slug": "timeline",
  "title": "Timeline",
  "category": "layout",
  "description": "A clean vertical tracking layout used to show chronological milestone points, logs, history feeds, or roadmap steps clearly alongside connected visual lines.",
  "installation": {
    "command": "cyan add timeline",
    "manual": [
      "Copy the timeline and timeline-item sub-files directly into your local components/ui directory.",
      "Verify that your layout handles vertical bounding gutters so track paths connect cleanly between rows."
    ]
  },
  "dependencies": {
    "packages": [
      "clsx",
      "tailwind-merge"
    ]
  },
  "usage": {
    "importCode": "import { Timeline, TimelineItem } from \"@/components/ui/timeline\";",
    "exampleCode": "import { Timeline, TimelineItem } from \"@/components/ui/timeline\";\n\nexport default function TimelineDemo() {\n  return (\n    <Timeline>\n      <TimelineItem\n        title=\"Milestone Initialization\"\n        date=\"January 2025\"\n        description=\"Established the master structural parameters and theme tokens for the project architecture shell.\"\n      />\n      <TimelineItem\n        title=\"Compound System Deployment\"\n        date=\"February 2025\"\n        description=\"Engineered modular form components and layout primitives into the core library catalog.\"\n      />\n      <TimelineItem\n        title=\"Production Node Sync\"\n        date=\"March 2025\"\n        description=\"Finalized end-to-end integration mapping models and executed production build telemetry.\"\n      />\n    </Timeline>\n  );\n}"
  },
  "composition": {
    "name": "Timeline",
    "children": [
      {
        "name": "TimelineItem"
      },
      {
        "name": "TimelineItem"
      },
      {
        "name": "TimelineItem"
      }
    ]
  },
  "examples": [
    {
      "id": "timeline-arrangements",
      "title": "Chronological Progression Feeds",
      "description": "Bundled layouts displaying standard chronological milestone logs mapping historical steps alongside connected node lines.",
      "demo": "TimelineVariantsPreview",
      "code": "import { Timeline, TimelineItem } from \"@/components/ui/timeline\";\n\nexport default function TimelineVariantsGroup() {\n  return (\n    <div className=\"w-full max-w-md mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm\">\n      {/* Category 1: Standard Track Feed Status */}\n      <Timeline>\n        <TimelineItem\n          title=\"Internship Onboarding\"\n          date=\"January 2025\"\n          description=\"Joined the engineering group and initialized local sandbox terminal systems.\"\n        />\n        <TimelineItem\n          title=\"Component Delivery\"\n          date=\"February 2025\"\n          description=\"Designed and deployed modular compound layout collections into production repositories.\"\n        />\n      </Timeline>\n    </div>\n  );\n}"
    }
  ],
  "props": [
    {
      "name": "Timeline.children",
      "type": "React.ReactNode",
      "description": "Accepts your sequential arrangement array of individual TimelineItem primitives."
    },
    {
      "name": "TimelineItem.title",
      "type": "string",
      "description": "The primary headline text written at the top of the event description block layer."
    },
    {
      "name": "TimelineItem.date",
      "type": "string",
      "description": "The chronological timing string or period indicator displayed directly under the block header."
    },
    {
      "name": "TimelineItem.description",
      "type": "string",
      "description": "The main paragraph body information detailing what specific action criteria or logs happened at this step."
    }
  ]
};
