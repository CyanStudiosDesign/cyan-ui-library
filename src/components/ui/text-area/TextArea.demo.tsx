"use client";

import { TextArea } from "./index";

export {
  TextareaDefaultPreview,
  TextareaVariantsPreview,
} from "@/registry/previews/text-area/TextAreaPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <div className="w-full max-w-sm">
      <TextArea
        placeholder={values.placeholder || "Share how this component feels..."}
        disabled={values.disabled === "true"}
      />
    </div>
  );
}
