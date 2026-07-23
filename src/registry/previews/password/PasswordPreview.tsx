"use client";

import Password from "@/components/ui/password/Password";

export function PasswordDefaultPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm ">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Create Account Credentials
        </span>

        <Password passwordLength={6} />
      </div>
    </div>
  );
}

export function PasswordMediumPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Secure Password
        </span>

        <Password passwordLength={12} />
      </div>
    </div>
  );
}

export function PasswordStrongPreview() {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Strong Password Generator
        </span>

        <Password passwordLength={20} />
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function PasswordIndicatorsPreview() {
  return (
    <div className="flex flex-col gap-8 w-full max-w-sm mx-auto">
      {/* Category 1: Default Length Threshold Evaluation */}
      <div className="flex flex-col gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Standard 6-Character Baseline</span>
        <Password passwordLength={6} />
      </div>

      {/* Category 2: Stricter Length Baseline Enforcement */}
      <div className="flex flex-col gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Extended 8-Character Minimum Attribute</span>
        <Password passwordLength={8} />
      </div>
    </div>
  );
}