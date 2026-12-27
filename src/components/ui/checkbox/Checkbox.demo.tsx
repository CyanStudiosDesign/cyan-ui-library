"use client";

import { Checkbox } from "./index";

export {
  CheckboxWithDescriptionPreview,
  CheckboxDisabledPreview,
  CheckboxCardDefaultPreview,
} from "@/registry/previews/checkbox/CheckboxPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <Checkbox
      label={values.label || "Enable Notifications"}
      defaultChecked={values.defaultChecked !== "false"}
      disabled={values.disabled === "true"}
    />
  );
}
