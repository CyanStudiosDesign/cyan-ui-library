"use client";

import * as React from "react";
import Alert, {
  AlertIcon,
  AlertTitle,
  AlertDescription,
  AlertAction,
} from "@/components/ui/alert/Alert";
import { Terminal } from "lucide-react";

export function AlertDefaultPreview() {
  return (
    <div className="w-full max-w-xl mx-auto">
      <Alert severity="info" variant="outline">
        <AlertIcon />
        <AlertTitle>
          Update notice
          <AlertDescription>
            A brand new version of this application is ready for download.
          </AlertDescription>
        </AlertTitle>
      </Alert>
    </div>
  );
}

export function AlertVariantsPreview() {
  return (
    <div className="flex flex-col gap-4 w-fit">
      <Alert severity="info" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Storage Limit</AlertTitle>
          <AlertDescription>
            Your workspace is currently at 84% capacity limit.
          </AlertDescription>
        </div>
      </Alert>

      <Alert severity="error" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Storage Limit</AlertTitle>
          <AlertDescription>
            Your workspace is currently at 84% capacity limit.
          </AlertDescription>
        </div>
      </Alert>

      <Alert severity="warning" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Storage Limit</AlertTitle>
          <AlertDescription>
            Your workspace is currently at 84% capacity limit.
          </AlertDescription>
        </div>
      </Alert>
    </div>
  );
}

export function AlertFeaturesPreview() {
  return (
    <div className="flex flex-col gap-4">
      {/* 1. Dismissible Alert Action */}
      <Alert severity="info" variant="subtle">
        <AlertIcon />
        <AlertTitle>
          Dismissible Notification
          <AlertDescription>
            Click the button on the right to remove this block.
          </AlertDescription>
        </AlertTitle>
        <AlertAction onClose={() => alert("Alert closed!")} />
      </Alert>

      {/* 2. Custom Icon Replacement */}
      <Alert severity="info" variant="subtle">
        <AlertIcon icon={Terminal} />
        <AlertTitle>
          Developer Console Log
          <AlertDescription>
            The cloud instance build process completed code processing.
          </AlertDescription>
        </AlertTitle>
      </Alert>
    </div>
  );
}

// Retained explicit structural variants for backwards lookup mapping compatibility
export function AlertSeverityVariantsPreview() {
  return (
    <div className="w-full max-w-xl mx-auto space-y-4">
      {/* 1. Info Severity */}
      <Alert severity="info" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>System Update</AlertTitle>
          <AlertDescription>
            A scheduled engine core reboot will begin at midnight.
          </AlertDescription>
        </div>
        <AlertAction onClose={() => undefined} />
      </Alert>

      {/* 2. Warning Severity */}
      <Alert severity="warning" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Storage Warning</AlertTitle>
          <AlertDescription>
            Your database asset capacity has exceeded 85% volume limits.
          </AlertDescription>
        </div>
        <AlertAction onClose={() => undefined} />
      </Alert>

      {/* 3. Error Severity */}
      <Alert severity="error" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Sync Failure</AlertTitle>
          <AlertDescription>
            The backup layout telemetry synchronization process dropped
            mid-stream.
          </AlertDescription>
        </div>
        <AlertAction onClose={() => undefined} />
      </Alert>
    </div>
  );
}

export function AlertOutlineVariantsPreview() {
  return (
    <div className="w-full max-w-xl mx-auto space-y-4">
      {/* 1. Subtle Variant */}
      <Alert severity="info" variant="subtle">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Subtle Standard Panel</AlertTitle>
          <AlertDescription>
            Uses background tint color layers to softly announce details.
          </AlertDescription>
        </div>
      </Alert>

      {/* 2. Outline Variant */}
      <Alert severity="info" variant="outline">
        <AlertIcon />
        <div className="flex-1 min-w-0">
          <AlertTitle>Sharp Outline Panel</AlertTitle>
          <AlertDescription>
            Uses transparent fill layers paired with crisp border tracks.
          </AlertDescription>
        </div>
      </Alert>
    </div>
  );
}
