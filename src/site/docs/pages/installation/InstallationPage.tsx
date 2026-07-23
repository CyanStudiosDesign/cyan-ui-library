import Link from "next/link";
import { ArrowRight, Package, Terminal } from "lucide-react";
import { TemporaryOnThisPage } from "@/site/docs/components/TemporaryOnThisPage";
import { DocsNextLink } from "@/site/docs/markdown/components/DocsNextLink";
import { Text } from "@/components/ui/typography/Typography";

const pageSections = [
  { id: "choose", title: "Choose" },
  { id: "difference", title: "Difference" },
];

const installOptions = [
  {
    title: "Use npx",
    href: "/docs/installation/npx",
    icon: Terminal,
    description:
      "Run Cyan UI commands without installing the CLI globally. Best for trying the library or using it occasionally.",
    command: "npx cyan-ui-library@latest add button",
  },
  {
    title: "Install cyan",
    href: "/docs/installation/cyan",
    icon: Package,
    description:
      "Install the CLI once and use the short cyan command everywhere. Best for frequent project work.",
    command: "cyan add button",
  },
];

export default function InstallationPage() {
  return (
    <>
      <main className="no-scrollbar h-full min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <article className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Text variant="h1">Installation</Text>
            <Text variant="muted">
              Pick the command style you want to use. Both paths copy the same
              component source into your project.
            </Text>
          </header>

          <section id="choose" className="grid scroll-mt-20 gap-4 md:grid-cols-2">
            {installOptions.map((option) => {
              const Icon = option.icon;

              return (
                <Link
                  key={option.href}
                  href={option.href}
                  className="focus-ring-visible group flex min-h-64 flex-col justify-between rounded-radius border border-border bg-surface p-4 transition-colors hover:bg-subtle"
                >
                  <span className="flex flex-col gap-4">
                    <span className="flex items-center justify-between gap-4">
                      <span className="grid size-12 place-items-center rounded-radius border border-border bg-canvas text-fg">
                        <Icon aria-hidden="true" className="size-6" />
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-6 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-fg"
                      />
                    </span>

                    <span className="flex flex-col gap-2">
                      <Text variant="h3">{option.title}</Text>
                      <Text variant="muted">{option.description}</Text>
                    </span>
                  </span>

                  <code className="mt-4 block rounded-radius border border-border bg-canvas px-3 py-2 font-mono text-sm text-fg-muted">
                    {option.command}
                  </code>
                </Link>
              );
            })}
          </section>

          <section id="difference" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">What Changes?</Text>
            <div className="rounded-radius border border-border">
              <div className="grid grid-cols-[8rem_1fr] border-b border-border">
                <div className="bg-surface px-4 py-3">
                  <Text variant="label">npx</Text>
                </div>
                <div className="px-4 py-3">
                  <Text variant="muted">
                    Prefix each command with{" "}
                    <code className="font-mono text-fg">
                      npx cyan-ui-library@latest
                    </code>
                    .
                  </Text>
                </div>
              </div>
              <div className="grid grid-cols-[8rem_1fr]">
                <div className="bg-surface px-4 py-3">
                  <Text variant="label">cyan</Text>
                </div>
                <div className="px-4 py-3">
                  <Text variant="muted">
                    Install once globally, then use shorter{" "}
                    <code className="font-mono text-fg">cyan</code> commands.
                  </Text>
                </div>
              </div>
            </div>
          </section>

          <DocsNextLink href="/docs/components" title="Components" />
        </article>
      </main>

      <TemporaryOnThisPage sections={pageSections} />
    </>
  );
}
