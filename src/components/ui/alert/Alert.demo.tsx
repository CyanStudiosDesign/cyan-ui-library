"use client";

import type { ComponentProps } from "react";
import Alert, { AlertDescription, AlertIcon, AlertTitle } from "./Alert";

export { AlertVariantsPreview, AlertFeaturesPreview } from "@/registry/previews/alert/AlertPreview";

type Severity = NonNullable<ComponentProps<typeof Alert>["severity"]>;
type Variant = NonNullable<ComponentProps<typeof Alert>["variant"]>;

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <Alert
      severity={(values.severity as Severity) || "info"}
      variant={(values.variant as Variant) || "subtle"}
      className="w-full max-w-md"
    >
      <AlertIcon />
      <div>
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components using the CLI.</AlertDescription>
      </div>
    </Alert>
  );
}
