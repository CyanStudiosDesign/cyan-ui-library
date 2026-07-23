"use client";

import * as React from "react";
import Container from "@/components/ui/input-otp/Container";

export function ContainerDefaultPreview() {
  return (
    <div className="w-full flex justify-center mx-auto">
      <Container length={4} />
    </div>
  );
}

export function ContainerVerificationPreview() {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="flex flex-col items-center gap-2 p-6 bg-surface border border-border rounded-xl shadow-sm w-full max-w-xl mx-auto">
        <span className="text-xs font-semibold text-fg-muted uppercase tracking-wider mb-2">
          Secure 2FA Verification
        </span>
        <Container length={6} />
        <p className="text-[11px] text-fg-subtle text-center mt-2">
          A secure 6-digit verification token was dispatched to your registered endpoint channel.
        </p>
      </div>
    </div>
  );
}

// --- Add-on Section: Extra Combined Document Previews ---
export function OtpVariantsPreview() {
  return (
    <div className="flex flex-col gap-10 w-full max-w-md mx-auto">
      {/* Category 1: Classic 4-Digit Row */}
      <div className="flex flex-col items-center gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Standard 4-Digit Login Pin</span>
        <Container length={4} />
      </div>

      {/* Category 2: High-Security 6-Digit Row */}
      <div className="flex flex-col items-center gap-2 p-4 bg-subtle/30 rounded-xl border border-border">
        <span className="text-xs font-semibold text-fg-muted">Two-Factor Auth (2FA) Code</span>
        <Container length={6} />
      </div>
    </div>
  );
}