import { TerminalCode } from "@/components/blocks/terminal-code";

export default function GetStarted() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-4">
      <h2 className="mb-10 text-center text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
        Get started in seconds
      </h2>
      <TerminalCode />
      <p className="mt-5 text-center text-sm text-fg-subtle">
        Works with any React project. Components are copied into your codebase.
      </p>
    </section>
  );
}
