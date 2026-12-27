import type { ComponentMeta } from "@/registry/types";

export const timelineMeta: ComponentMeta = {
  "slug": "timeline",
  "title": "Timeline",
  "category": "layout",
  "gridSpan": "2x1",
  "description": "A clean vertical tracking layout used to show chronological milestone points, logs, history feeds, or roadmap steps clearly alongside connected visual lines.",
  "installation": {
    "command": "cyan ui timeline",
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
    "exampleCode": "import { Timeline, TimelineItem } from \"@/components/ui/timeline\";\n\nexport default function TimelineDemo() {\n  return (\n    <Timeline>\n      <TimelineItem date=\"Jan 2024\" title=\"Seed Funding\" status=\"completed\" />\n      <TimelineItem date=\"Mar 2024\" title=\"Product MVP\" status=\"completed\" />\n      <TimelineItem date=\"May 2024\" title=\"First Client\" status=\"active\" />\n      <TimelineItem date=\"Jul 2024\" title=\"Series A\" status=\"upcoming\" />\n      <TimelineItem date=\"Sep 2024\" title=\"Global Expansion\" status=\"upcoming\" />\n    </Timeline>\n  );\n}"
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
      "description": "Alternating vertical milestone timeline with completed, active, and upcoming states.",
      "demo": "TimelineVariantsPreview",
      "code": "import { Timeline, TimelineItem } from \"@/components/ui/timeline\";\n\nexport default function TimelineVariantsGroup() {\n  return (\n    <Timeline>\n      <TimelineItem date=\"Jan 2024\" title=\"Seed Funding\" status=\"completed\" />\n      <TimelineItem date=\"Mar 2024\" title=\"Product MVP\" status=\"completed\" />\n      <TimelineItem date=\"May 2024\" title=\"First Client\" status=\"active\" />\n      <TimelineItem date=\"Jul 2024\" title=\"Series A\" status=\"upcoming\" />\n      <TimelineItem date=\"Sep 2024\" title=\"Global Expansion\" status=\"upcoming\" />\n    </Timeline>\n  );\n}"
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
