"use client";

import Timeline from "@/components/ui/timeline/Timeline";
import TimelineItem from "@/components/ui/timeline/TimelineItem";

export function TimelineDefaultPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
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
    </div>
  );
}

export function TimelineProductPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <Timeline>
        <TimelineItem
          title="Product Planning"
          date="Week 1"
          description="Defined requirements, user flows, and feature priorities."
        />

        <TimelineItem
          title="Development Sprint"
          date="Week 3"
          description="Implemented core functionality and completed component integration."
        />

        <TimelineItem
          title="Public Launch"
          date="Week 6"
          description="Released the product and began monitoring usage metrics."
        />
      </Timeline>
    </div>
  );
}

export function TimelineEducationPreview() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <Timeline>
        <TimelineItem
          title="Foundations"
          date="Month 1"
          description="Learned fundamental concepts and established a study routine."
        />

        <TimelineItem
          title="Hands-On Practice"
          date="Month 2"
          description="Built practical projects and applied concepts in real scenarios."
        />

        <TimelineItem
          title="Advanced Topics"
          date="Month 3"
          description="Explored deeper concepts and completed a capstone project."
        />
      </Timeline>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function TimelineVariantsPreview() {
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
}