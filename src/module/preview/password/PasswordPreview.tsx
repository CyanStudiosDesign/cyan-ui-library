"use client";

import Password from "@/components/ui/password/Password";

export function PasswordDefaultPreview() {
  return (
    <div className="w-full max-w-sm ">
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
    <div className="w-full max-w-sm">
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
    <div className="w-full max-w-sm">
      <div className="p-6 bg-surface border border-border rounded-xl shadow-sm">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-3 block text-center">
          Strong Password Generator
        </span>

        <Password passwordLength={20} />
      </div>
    </div>
  );
}
