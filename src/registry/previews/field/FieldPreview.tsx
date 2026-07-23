"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldTitle,
} from "@/components/ui/field";

interface FieldPreviewProps {
  previewKey?: string;
}

function PreviewShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-xl rounded-2xl border border-border bg-surface p-5 shadow-sm">
      {children}
    </div>
  );
}

export function FieldPreview({
  previewKey = "field-login",
}: FieldPreviewProps) {
  if (previewKey === "field-password") {
    return (
      <PreviewShell>
        <div className="space-y-5">
          <div>
            <p className="text-sm font-medium text-fg">Create Password</p>
            <p className="mt-1 text-sm text-fg-muted">
              A secure password field with clear helper guidance.
            </p>
          </div>

          <Field id="new-password">
            <FieldTitle>Password</FieldTitle>

            <FieldContent>
              <input
                id="new-password"
                type="password"
                placeholder="Enter a strong password"
                className="focus-ring-visible w-full rounded-lg border border-border bg-canvas px-3 py-2 text-fg placeholder:text-fg-subtle"
              />
            </FieldContent>

            <FieldDescription>
              Use at least 8 characters with one number or symbol.
            </FieldDescription>
          </Field>
        </div>
      </PreviewShell>
    );
  }

  if (previewKey === "field-error") {
    return (
      <PreviewShell>
        <div className="space-y-5">
          <div>
            <p className="text-sm font-medium text-fg">Validation State</p>
            <p className="mt-1 text-sm text-fg-muted">
              Error feedback stays connected to the field content.
            </p>
          </div>

          <Field id="workspace-name" error="Workspace name is required.">
            <FieldTitle>Workspace Name</FieldTitle>

            <FieldContent>
              <input
                id="workspace-name"
                type="text"
                placeholder="Cyan Design Team"
                className="focus-ring-visible w-full rounded-lg border border-danger bg-canvas px-3 py-2 text-fg placeholder:text-fg-subtle"
              />
            </FieldContent>

            <FieldError />
          </Field>
        </div>
      </PreviewShell>
    );
  }

  return (
    <PreviewShell>
      <div className="space-y-5">
        <div>
          <p className="text-sm font-medium text-fg">Login Details</p>
          <p className="mt-1 text-sm text-fg-muted">
            A basic sign-in field with accessible label and description.
          </p>
        </div>

        <Field id="login-email">
          <FieldTitle>Email Address</FieldTitle>

          <FieldContent>
            <input
              id="login-email"
              type="email"
              placeholder="john@example.com"
              className="focus-ring-visible w-full rounded-lg border border-border bg-canvas px-3 py-2 text-fg placeholder:text-fg-subtle"
            />
          </FieldContent>

          <FieldDescription>
            Use the email connected to your Cyan account.
          </FieldDescription>
        </Field>
      </div>
    </PreviewShell>
  );
}

export default FieldPreview;
