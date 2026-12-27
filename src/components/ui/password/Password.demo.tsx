"use client";

import Password from "./Password";

export {
  PasswordDefaultPreview,
  PasswordMediumPreview,
  PasswordStrongPreview,
} from "@/registry/previews/password/PasswordPreview";

export function Playground({ values }: { values: Record<string, string> }) {
  return (
    <Password
      passwordLength={Number(values.passwordLength ?? 6)}
      requireLowercase={values.requireLowercase !== "false"}
      requireUppercase={values.requireUppercase !== "false"}
      requireNumber={values.requireNumber !== "false"}
      requireSpecial={values.requireSpecial !== "false"}
    />
  );
}
