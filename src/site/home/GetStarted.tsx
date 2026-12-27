import { Terminal } from "lucide-react";
import { CommandTabs } from "@/components/blocks/command-tabs";

export default function GetStarted() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20">
      <h2 className="mb-10 text-center text-3xl font-light tracking-tight text-fg sm:text-4xl">
        Get started in seconds
      </h2>
      <CommandTabs
        className="w-full max-w-xl"
        items={[
          {
            value: "npm",
            label: "npm",
            icon: <Terminal className="size-3.5 text-fg-muted" />,
            command: "npm install -g cyanstudios@latest",
          },
          {
            value: "npx",
            label: "npx",
            icon: <Terminal className="size-3.5 text-fg-muted" />,
            command: "npx cyanstudios",
          },
          {
            value: "pnpm",
            label: "pnpm",
            icon: <Terminal className="size-3.5 text-fg-muted" />,
            command: "pnpm add -g cyanstudios@latest",
          },
          {
            value: "bun",
            label: "bun",
            icon: <Terminal className="size-3.5 text-fg-muted" />,
            command: "bun add -g cyanstudios@latest",
          },
        ]}
      />
      <p className="mt-5 text-center text-sm text-fg-subtle">
        Works with any React project. Components are copied into your codebase.
      </p>
    </section>
  );
}
