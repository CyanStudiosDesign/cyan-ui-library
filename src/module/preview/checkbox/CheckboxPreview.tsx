"use client";

import {
  CheckboxCard,
  CheckboxLabel,
  CheckboxIndicator,
  CheckboxDescription,
} from "@/components/ui/checkbox";

// --- Variant 1: Default Preview (Card Style) ---
export function CheckboxCardDefaultPreview() {
  return (
    <div className="w-full max-w-xl">
      <CheckboxCard>
        <CheckboxLabel>
          <CheckboxIndicator />
          Enable notifications
        </CheckboxLabel>
        <CheckboxDescription>
          Automatically sync and push immediate system updates directly onto
          your user desktop dashboard environment.
        </CheckboxDescription>
      </CheckboxCard>
    </div>
  );
}

// --- Variant 2: Disabled State ---
export function CheckboxDisabledPreview() {
  return (
    <div className="w-full max-w-xl">
      <CheckboxLabel>
        <CheckboxIndicator disabled />
        <span className="opacity-50">Subscribe to weekly newsletter</span>
      </CheckboxLabel>
    </div>
  );
}

// --- Variant 3: Standard Field Layout with Description ---
export function CheckboxWithDescriptionPreview() {
  return (
    <div className="w-full max-w-xl">
      <div className="flex flex-col gap-1">
        <CheckboxLabel>
          <CheckboxIndicator />
          Accept terms and conditions
        </CheckboxLabel>
        <CheckboxDescription>
          By checking this box, you agree to our centralized terms of service
          and privacy rules.
        </CheckboxDescription>
      </div>
    </div>
  );
}
