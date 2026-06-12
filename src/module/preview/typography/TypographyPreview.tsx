"use client";
import { Text } from "@/components/ui/typography/Typography";
export function TextDefaultPreview() {
  return (
    <div className="w-full max-w-xl">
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
          "Consistently structured text blocks drastically enhance developer
          scannability and user text comprehension."
        </Text>
      </div>
    </div>
  );
}

export function TextArticlePreview() {
  return (
    <div className="w-full max-w-xl">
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
          "Consistency is one of the strongest multipliers in product design."
        </Text>
      </div>
    </div>
  );
}

export function TextDocumentationPreview() {
  return (
    <div className="w-full max-w-xl">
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
          "Good documentation reduces friction and accelerates adoption."
        </Text>
      </div>
    </div>
  );
}
