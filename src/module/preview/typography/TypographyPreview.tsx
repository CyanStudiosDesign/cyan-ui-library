"use client";

import { Text } from "@/components/ui/typography/Typography";

export function TextDefaultPreview() {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="space-y-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <Text variant="overline">Platform Architecture Documentation</Text>

        <Text variant="h1">Typography Guide Matrix</Text>

        <Text variant="lead">
          Configure system text scales using central design tokens to enforce
          clean line-height and typographic hierarchies across layouts.
        </Text>

        <Text variant="para">
          This standard paragraph supports embedded nodes such as{" "}
          <Text variant="code">cyan add typography</Text> or keyboard layout
          tags like <Text variant="kbd">⌘ K</Text> seamlessly inline.
        </Text>

        <Text variant="blockquote">
          &ldquo;Consistently structured text blocks drastically enhance developer
          scannability and user text comprehension.&rdquo;
        </Text>
      </div>
    </div>
  );
}

export function TextArticlePreview() {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="space-y-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <Text variant="overline">Knowledge Base</Text>

        <Text variant="h1">Building Scalable Design Systems</Text>

        <Text variant="lead">
          Design systems help teams create consistent user experiences while
          improving development efficiency.
        </Text>

        <Text variant="para">
          Install the package using{" "}
          <Text variant="code">npm install @cyan/ui</Text> and open the command
          palette with <Text variant="kbd">Ctrl K</Text>.
        </Text>

        <Text variant="blockquote">
          &ldquo;Consistency is one of the strongest multipliers in product design.&rdquo;
        </Text>
      </div>
    </div>
  );
}

export function TextDocumentationPreview() {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="space-y-4 p-6 bg-surface border border-border rounded-xl shadow-sm">
        <Text variant="overline">API Reference</Text>

        <Text variant="h1">Getting Started</Text>

        <Text variant="lead">
          Follow the setup process below to integrate the component library into
          your application.
        </Text>

        <Text variant="para">
          Run <Text variant="code">cyan init</Text> to create the configuration
          file, then press <Text variant="kbd">Enter</Text> to continue.
        </Text>

        <Text variant="blockquote">
          &ldquo;Good documentation reduces friction and accelerates adoption.&rdquo;
        </Text>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function TypographyVariantsPreview() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-xl mx-auto p-4 bg-surface border border-border rounded-xl shadow-sm">
      {/* Category 1: Structural Headings Display */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Heading Scales</span>
        <Text variant="h1">Main Title (h1)</Text>
        <Text variant="h2">Section Header (h2)</Text>
        <Text variant="h3">Sub-Section (h3)</Text>
        <Text variant="h4">Small Component Label (h4)</Text>
      </div>

      {/* Category 2: Inline Text Customizations */}
      <div className="space-y-2 pt-2 border-t border-border">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Inline Elements</span>
        <Text variant="para">
          Use the <Text variant="code">code block</Text> styling or keyboard shortcut <Text variant="kbd">Ctrl + P</Text> highlights embedded right inside standard body paragraphs.
        </Text>
      </div>

      {/* Category 3: Alert & Status Responses */}
      <div className="space-y-1 pt-2 border-t border-border">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider block mb-1">Validation Statuses</span>
        <Text variant="success">Task operation finalized successfully.</Text>
        <Text variant="error">Connection parameter check failed.</Text>
      </div>
    </div>
  );
}
