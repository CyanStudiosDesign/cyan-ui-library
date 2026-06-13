"use client";

import Alert from "@/components/ui/alert/Alert";

export function AlertDefaultPreview() {
  return (
    <div className="flex w-full justify-center">
      <Alert
        severity="success"
        variant="subtle"
        title="Payment successful"
        description="Your payment has been processed successfully."
        onClose={() => undefined}
      />
    </div>
  );
}
