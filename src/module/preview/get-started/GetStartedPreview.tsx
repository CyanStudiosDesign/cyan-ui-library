"use client";

import { TerminalCode } from "@/components/blocks/terminal-code";

export function TerminalCodeDefaultPreview() {
  return <TerminalCode />;
}

export function TerminalCodeCustomPreview() {
  return (
    <TerminalCode
      defaultGroup="add"
      defaultPackageManager="pnpm"
      showShortcuts
      commandGroups={[
        {
          value: "add",
          label: "Add",
          description: "Copy the reusable Terminal Code block into your project.",
          commands: {
            npm: "npx cyan-ui-library add terminal-code",
            pnpm: "pnpm dlx cyan-ui-library add terminal-code",
            bun: "bunx cyan-ui-library add terminal-code",
          },
        },
        {
          value: "docs",
          label: "Docs",
          description: "Open local documentation for this block.",
          commands: {
            npm: "npm run docs -- terminal-code",
            pnpm: "pnpm docs terminal-code",
            bun: "bun run docs terminal-code",
          },
        },
      ]}
      packageManagers={[
        { value: "npm", label: "npm" },
        { value: "pnpm", label: "pnpm" },
        { value: "bun", label: "bun" },
      ]}
    />
  );
}
