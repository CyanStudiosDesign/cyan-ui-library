"use client";

import React from "react";
import {
  Bot,
  Filter,
  Layers,
  MapPin,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { FluidButton } from "@/components/blocks/glass-button";
import type { DepthCarouselItem } from "@/components/ui/depth-carousel/DepthCarousel";
import {
  ChatBubble,
  ChatComposer,
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageText,
  ChatterInboxScreen,
  ChatterThreadScreen,
  ChatVoiceBubble,
} from "./chatter";

export const LIKED_COMPONENTS_KEY = "cyan:liked-components";
export const LIKED_KITS_KEY = "cyan:liked-kits";

export interface ExploreKit {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  cliCommand: string;
  componentsCount: number;
  updatedAt: string;
  highlights: { title: string; description: string }[];
  slides: DepthCarouselItem[];
  faqs: { id: string; question: string; answer: string }[];
}

export const EXPLORE_KITS: ExploreKit[] = [
  {
    slug: "chatter",
    title: "Chatter",
    subtitle:
      "Tactile wavy messaging suite with voice waveforms, media grids, avatar-stacked reactions, stories, and live composers.",
    category: "Chatter",
    badge: "Complete App",
    cliCommand: "cyan add wavy-chips",
    componentsCount: 8,
    updatedAt: "v1.0 · Dec 2026",
    highlights: [
      {
        title: "Tactile Wavy Message Bubbles",
        description:
          "Spring-eased hover/press feedback, corner reaction pills, avatar stacks, and thumbs up/down voting.",
      },
      {
        title: "Interactive Voice & Media",
        description:
          "Playable waveform audio pills with live progress bars and multi-image attachment grids.",
      },
      {
        title: "Inbox, Stories & Tab Bar",
        description:
          "StoryStrip with floating thought notes, active green/time badges, and WavyChips conversation filters.",
      },
      {
        title: "Live Working Composer",
        description:
          "Typing switches the quick thumbs-up button to Send and appends new wavy messages directly to the thread.",
      },
    ],
    slides: [
      {
        id: "chatter-thread",
        title: "Conversation Thread",
        subtitle: "Rich bubbles, voice notes & media reactions",
        badge: "01 / Thread",
        content: (
          <div className="h-[290px] w-full max-w-sm overflow-hidden">
            <ChatterThreadScreen />
          </div>
        ),
      },
      {
        id: "chatter-inbox",
        title: "Chats Inbox",
        subtitle: "Stories strip, WavyChips filters & active badges",
        badge: "02 / Inbox",
        content: (
          <div className="h-[290px] w-full max-w-xs overflow-hidden">
            <ChatterInboxScreen />
          </div>
        ),
      },
      {
        id: "chatter-primitives",
        title: "Voice & Reaction Primitives",
        subtitle: "Playable waveform, avatar stack & composer",
        badge: "03 / Primitives",
        content: (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <ChatMessage from="peer">
              <ChatMessageAvatar name="Alex" online />
              <ChatBubble from="peer" initialReactions={["❤️"]}>
                <ChatMessageText>
                  Please provide more details about your request
                </ChatMessageText>
              </ChatBubble>
            </ChatMessage>
            <div className="flex justify-end">
              <ChatVoiceBubble duration="2:19" from="user" />
            </div>
            <ChatComposer className="rounded-2xl border border-border bg-surface" />
          </div>
        ),
      },
    ],
    faqs: [
      {
        id: "ch-faq-1",
        question: "Are Chatter components included in the main Components grid?",
        answer:
          "No. Chatter is scoped exclusively to Application UI as a cohesive messaging kit so its domain-specific inbox, story strip, and composer stay together.",
      },
      {
        id: "ch-faq-2",
        question: "Do all Chatter interactions use Cyan's wavy motion & sound?",
        answer:
          "Yes. Bubbles, reactions, voice playback, story pills, and composer actions use spring-eased transforms, reduced-motion guards, and sound-engine feedback.",
      },
    ],
  },
  {
    slug: "liquid-glass",
    title: "Liquid Glass",
    subtitle:
      "Refractive glassmorphic surfaces, floating action bars, segmented controls, and tactile widgets adapted to Cyan feel tokens.",
    category: "Design System Kit",
    badge: "Featured",
    cliCommand: "cyan add glass-button card picker",
    componentsCount: 14,
    updatedAt: "v1.2 · Dec 2026",
    highlights: [
      {
        title: "Optical Refraction & Clear Tint",
        description:
          "Real-time backdrop displacement with light/dark adaptive rim lighting and zero harsh shadows.",
      },
      {
        title: "Wavy Spring Physics",
        description:
          "Pointer pull, release overshoot, and tactile sound feedback wired into every interactive surface.",
      },
      {
        title: "Theme-Token Native",
        description:
          "Automatically switches between light canvas and dark obsidian surfaces via data-theme.",
      },
      {
        title: "Composable Primitives",
        description:
          "Drop-in FluidButton, Picker, Glass Card, and Segmented Controls ready for production apps.",
      },
    ],
    slides: [
      {
        id: "lg-controls",
        title: "Refractive Action Controls",
        subtitle: "Clear & tinted glass buttons with pointer light",
        badge: "01 / Controls",
        content: (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <FluidButton material="tinted" color="#0ea5e9" size="md">
              Primary Action
            </FluidButton>
            <FluidButton material="clear" size="md">
              Secondary
            </FluidButton>
            <FluidButton material="tinted" color="#ec4899" size="md">
              Upgrade
            </FluidButton>
          </div>
        ),
      },
      {
        id: "lg-panel",
        title: "Floating Glass Dock",
        subtitle: "Translucent surface with layered controls",
        badge: "02 / Dock",
        content: (
          <div className="flex w-full max-w-xs flex-col gap-3 rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span>Playback Speed</span>
              <span className="font-mono text-fg">1.25x</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-subtle">
              <div className="h-full w-3/5 rounded-full bg-fg" />
            </div>
            <div className="flex justify-end gap-2">
              <FluidButton material="clear" size="sm">
                Reset
              </FluidButton>
              <FluidButton material="tinted" color="#0ea5e9" size="sm">
                Apply
              </FluidButton>
            </div>
          </div>
        ),
      },
      {
        id: "lg-widget",
        title: "Compact Status Card",
        subtitle: "Adaptive glass widget for dashboards",
        badge: "03 / Widget",
        content: (
          <div className="flex w-full max-w-xs items-center justify-between rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-subtle text-fg">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <div className="text-sm font-medium text-fg">Motion Engine</div>
                <div className="text-xs text-fg-muted">60fps · Reduced motion aware</div>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-500">
              Active
            </span>
          </div>
        ),
      },
    ],
    faqs: [
      {
        id: "lg-faq-1",
        question: "How does Liquid Glass adapt between light and dark themes?",
        answer:
          "All surfaces read CSS custom properties from Cyan's theme tokens (--bg-canvas, --bg-surface, --border, --fg) and adjust glass tint opacity automatically under data-theme='light' or 'dark'.",
      },
      {
        id: "lg-faq-2",
        question: "Does it respect prefers-reduced-motion?",
        answer:
          "Yes. Every wavy spring and pointer pull checks useReducedMotion() and falls back to instant state transitions when reduced motion is enabled.",
      },
      {
        id: "lg-faq-3",
        question: "Can I install only specific pieces via the CLI?",
        answer:
          "Yes. Run `cyan add glass-button` or `cyan add card` to pull individual components into your project without extra dependencies.",
      },
    ],
  },
  {
    slug: "maps-and-filter",
    title: "Maps & Filter",
    subtitle:
      "Split-view location explorer with multi-facet filter chips, search command, and tactile pin cards.",
    category: "Application UI",
    badge: "Complete Kit",
    cliCommand: "cyan add command-tabs card badge",
    componentsCount: 11,
    updatedAt: "v1.1 · Dec 2026",
    highlights: [
      {
        title: "Multi-Facet Filter Bar",
        description:
          "Instant price, distance, and category chips synced with URL query parameters.",
      },
      {
        title: "Split Map & List Viewport",
        description:
          "Responsive 2-column layout with sticky map canvas and scrollable listing cards.",
      },
      {
        title: "Interactive Pin Preview",
        description:
          "Hovering a result card highlights its corresponding map marker with smooth focus.",
      },
      {
        title: "Zero-Flicker State",
        description:
          "Optimistic filter transitions with keyboard-accessible result navigation.",
      },
    ],
    slides: [
      {
        id: "mf-split",
        title: "Split Explorer Layout",
        subtitle: "Search bar, facet pills & live map markers",
        badge: "01 / Viewport",
        content: (
          <div className="grid w-full max-w-sm grid-cols-[1.2fr_1fr] gap-2.5">
            <div className="flex flex-col gap-2 rounded-xl border border-border bg-surface p-2.5">
              <div className="flex items-center gap-1.5 rounded-lg border border-border bg-canvas px-2 py-1 text-[11px] text-fg-muted">
                <Search className="h-3 w-3" />
                <span>San Francisco, CA</span>
              </div>
              <div className="rounded-lg border border-border bg-subtle/50 p-2">
                <div className="text-xs font-medium text-fg">Studio Loft</div>
                <div className="text-[10px] text-fg-muted">$180 / night · 4.9 ★</div>
              </div>
              <div className="rounded-lg border border-border bg-subtle/50 p-2">
                <div className="text-xs font-medium text-fg">Bayview Suite</div>
                <div className="text-[10px] text-fg-muted">$240 / night · 4.8 ★</div>
              </div>
            </div>
            <div className="relative flex items-center justify-center rounded-xl border border-border bg-subtle/60 p-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] font-medium text-fg shadow-sm">
                <MapPin className="h-2.5 w-2.5 text-sky-500" />
                $180
              </span>
            </div>
          </div>
        ),
      },
      {
        id: "mf-filters",
        title: "Facet Filter Drawer",
        subtitle: "Compact filter chips & range controls",
        badge: "02 / Filters",
        content: (
          <div className="flex w-full max-w-xs flex-col gap-3 rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center justify-between text-xs font-medium text-fg">
              <span className="flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
              </span>
              <span className="text-fg-muted">3 active</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Workspace", "Fast Wi-Fi", "Instant Book", "Pool"].map((tag, i) => (
                <span
                  key={tag}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                    i < 2
                      ? "border-fg bg-fg text-canvas"
                      : "border-border bg-subtle text-fg-muted"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ),
      },
    ],
    faqs: [
      {
        id: "mf-faq-1",
        question: "Can I swap the map provider (Mapbox, Leaflet, Google Maps)?",
        answer:
          "Yes. The map viewport is an isolated slot component—pass your preferred map canvas while keeping Cyan's marker pills and filter state hooks.",
      },
      {
        id: "mf-faq-2",
        question: "Are filters synced with the URL?",
        answer:
          "Filter selections serialize cleanly to query parameters so users can bookmark, share, or navigate back without losing state.",
      },
    ],
  },
  {
    slug: "ai-chat-kit",
    title: "AI Chat Kit",
    subtitle:
      "Streaming prompt composer, thread history sidebar, model switcher, and inline citation cards.",
    category: "Application UI",
    badge: "New",
    cliCommand: "cyan add command-menu textarea button",
    componentsCount: 12,
    updatedAt: "v1.0 · Dec 2026",
    highlights: [
      {
        title: "Auto-Expanding Composer",
        description:
          "Keyboard-first prompt input with attachment chips, model selector, and stop/regenerate states.",
      },
      {
        title: "Collapsible Thread Sidebar",
        description:
          "Grouped conversation history with instant search and keyboard shortcuts.",
      },
      {
        title: "Rich Response Blocks",
        description:
          "Built-in CodeBlock, citation pills, and copy/feedback actions on every assistant turn.",
      },
      {
        title: "Streaming-Ready Layout",
        description:
          "Smooth scroll anchoring that respects user scroll-up while tokens stream in.",
      },
    ],
    slides: [
      {
        id: "ai-composer",
        title: "Prompt Composer & Thread",
        subtitle: "Streaming message list with glass composer",
        badge: "01 / Chat",
        content: (
          <div className="flex w-full max-w-sm flex-col gap-2.5">
            <div className="flex items-start gap-2 rounded-xl border border-border bg-surface p-3 text-xs text-fg-muted">
              <Bot className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
              <span>Generated 3 collection routes and updated schema types.</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border bg-surface px-3 py-2 text-xs text-fg-subtle">
              <span>Ask anything or type / for commands...</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-fg text-canvas">
                <Send className="h-3 w-3" />
              </span>
            </div>
          </div>
        ),
      },
      {
        id: "ai-tools",
        title: "Tool Call & Citation Cards",
        subtitle: "Expandable execution traces inside responses",
        badge: "02 / Traces",
        content: (
          <div className="flex w-full max-w-xs flex-col gap-2 rounded-xl border border-border bg-surface p-3.5 text-xs">
            <div className="flex items-center justify-between text-fg">
              <span className="font-medium">cyan backend types</span>
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-500">
                Completed
              </span>
            </div>
            <p className="text-[11px] text-fg-muted">
              Synced 4 collections to generated/database.d.ts
            </p>
          </div>
        ),
      },
    ],
    faqs: [
      {
        id: "ai-faq-1",
        question: "Does AI Chat Kit work with Vercel AI SDK or custom SSE streams?",
        answer:
          "Yes. The message list and composer are purely presentational and bind cleanly to `useChat()` or any custom ReadableStream / EventSource handler.",
      },
      {
        id: "ai-faq-2",
        question: "Are code blocks inside responses syntax-highlighted?",
        answer:
          "Yes, assistant messages reuse Cyan's CodeBlock component with one-click copy and language badges.",
      },
    ],
  },
  {
    slug: "analytics-workspace",
    title: "Analytics Workspace",
    subtitle:
      "Executive telemetry dashboard combining radial charts, activity heatmaps, and sortable data tables.",
    category: "Application UI",
    badge: "Charts",
    cliCommand: "cyan add radial-chart heatmap table",
    componentsCount: 9,
    updatedAt: "v1.1 · Dec 2026",
    highlights: [
      {
        title: "Interactive Chart Suite",
        description:
          "Radial, Area, Line, Bar, and GitHub-style Heatmap charts powered by Counter animations.",
      },
      {
        title: "Advanced Data Table",
        description:
          "Multi-select checkboxes, sorting, and status badges with zero horizontal overflow.",
      },
      {
        title: "Date Range Picker",
        description:
          "Airbnb-style calendar & DateReel controls for instant metric comparison.",
      },
      {
        title: "Theme-Consistent Palettes",
        description:
          "Carefully calibrated chart contrast for both light and dark modes.",
      },
    ],
    slides: [
      {
        id: "aw-kpi",
        title: "Telemetry Overview",
        subtitle: "Compact metric cards & radial progress",
        badge: "01 / Metrics",
        content: (
          <div className="grid w-full max-w-sm grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-border bg-surface p-3">
              <div className="text-[11px] text-fg-muted">Active Users</div>
              <div className="mt-1 text-lg font-semibold text-fg">24,810</div>
              <div className="mt-0.5 text-[11px] text-emerald-500">+14.2%</div>
            </div>
            <div className="rounded-xl border border-border bg-surface p-3">
              <div className="text-[11px] text-fg-muted">API Latency</div>
              <div className="mt-1 text-lg font-semibold text-fg">18ms</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">p95 global</div>
            </div>
          </div>
        ),
      },
      {
        id: "aw-filters",
        title: "Segment & Cohort Bar",
        subtitle: "Quick filtering across environments",
        badge: "02 / Segments",
        content: (
          <div className="flex w-full max-w-xs items-center justify-between rounded-xl border border-border bg-surface p-3.5 text-xs">
            <span className="flex items-center gap-2 text-fg">
              <Filter className="h-3.5 w-3.5 text-fg-muted" />
              Production · Last 30d
            </span>
            <Layers className="h-3.5 w-3.5 text-fg-muted" />
          </div>
        ),
      },
    ],
    faqs: [
      {
        id: "aw-faq-1",
        question: "Are the chart numbers animated on update?",
        answer:
          "Yes, metric readouts use Cyan's Counter component so value changes animate smoothly when switching date ranges.",
      },
      {
        id: "aw-faq-2",
        question: "Can I use individual charts without the full workspace?",
        answer:
          "Every chart component (Radial, Heatmap, Line, Area, Bar, Funnel, Sankey) is published standalone in the Charts category.",
      },
    ],
  },
];

export function getExploreKit(slug: string): ExploreKit | undefined {
  return EXPLORE_KITS.find((kit) => kit.slug === slug);
}
