"use client";

import Container from "@/components/ui/input-otp/Container";


export function ContainerDefaultPreview() {
  return (
    <div className="w-full max-w-xl">
      <Container length={4} />
    </div>
  );
}

export function ContainerVerificationPreview() {
  return (
    <div className="w-full max-w-xl">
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