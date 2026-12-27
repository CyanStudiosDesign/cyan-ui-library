"use client";

import { Text } from "@/components/ui/typography";

export type TitleVariant = "h1" | "h2" | "h3" | "h4";

export function TypographyVariantsPreview({
  titleVariant = "h2",
}: {
  titleVariant?: TitleVariant;
} = {}) {
  return (
    <div className="flex flex-col gap-5 w-full max-w-md mx-auto">
      <div className="space-y-1">
        <span className="text-xs font-medium text-fg-muted uppercase tracking-wider block">
          Title ({titleVariant})
        </span>
        <Text variant={titleVariant}>Design System Title</Text>
        <Text variant="para">
          Clean typographic scales for headings, body text, and UI feedback.
        </Text>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <span className="text-xs font-medium text-fg-muted uppercase tracking-wider">
          Keyboard Shortcut
        </span>
        <div className="flex items-center gap-1.5">
          <Text variant="kbd">⌘</Text>
          <Text variant="kbd">K</Text>
        </div>
      </div>

      <div className="space-y-1 pt-3 border-t border-border">
        <span className="text-xs font-medium text-fg-muted uppercase tracking-wider block">
          Validation
        </span>
        <Text variant="success">Everything looks good.</Text>
        <Text variant="error">Please enter a valid email address.</Text>
      </div>
    </div>
  );
}

export function TextDefaultPreview() {
  return <TypographyVariantsPreview />;
}
