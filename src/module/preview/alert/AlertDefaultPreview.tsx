"use client";

import Alert, { AlertIcon, AlertTitle, AlertDescription, AlertAction } from "@/components/ui/alert/Alert";

export function AlertDefaultPreview() {
  return (
    <div className="flex w-full justify-center">
      <Alert severity="success" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Payment successful</AlertTitle>
          <AlertDescription>Your payment has been processed successfully.</AlertDescription>
        </div>
        <AlertAction onClose={() => undefined} />
      </Alert>
    </div>
  );
}