import Link from "next/link";
import { CodeBlock } from "@/components/blocks/code-block";
import { TemporaryOnThisPage } from "@/site/docs/components/TemporaryOnThisPage";
import { DocsNextLink } from "@/site/docs/markdown/components/DocsNextLink";
import { Text } from "@/components/ui/typography";

const pageSections = [
  { id: "install", title: "Install" },
  { id: "setup", title: "Setup" },
  { id: "add", title: "Add" },
];

export default function CyanInstallationPage() {
  return (
    <>
      <main className="no-scrollbar h-full min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <article className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Text variant="overline">Installation</Text>
            <Text variant="h1">Install cyan</Text>
            <Text variant="muted">
              Install the CLI once, then use the short{" "}
              <code className="font-mono text-fg">cyan</code> command in every
              project.
            </Text>
          </header>

          <section id="install" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">Install The CLI</Text>
            <CodeBlock
              code="npm install -g cyan-ui-library@latest"
              language="bash"
              showLineNumbers={false}
            />
            <Text variant="muted">
              This makes <code className="font-mono text-fg">cyan</code>{" "}
              available in your terminal.
            </Text>
          </section>

          <section id="setup" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">Initialize Your Project</Text>
            <CodeBlock code="cyan init" language="bash" showLineNumbers={false} />
            <Text variant="muted">
              Run this from the root of your app. It creates{" "}
              <code className="font-mono text-fg">cyan.config.json</code> and
              prepares the default import alias.
            </Text>
          </section>

          <section id="add" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">Add Components</Text>
            <CodeBlock
              code={`cyan list ui
cyan add button`}
              language="bash"
              showLineNumbers={false}
            />
            <Text variant="muted">
              Need one-off commands instead?{" "}
              <Link
                href="/docs/installation/npx"
                className="text-link underline-offset-4 hover:underline"
              >
                Use npx without installing globally.
              </Link>
            </Text>
          </section>

          <DocsNextLink href="/docs/components" title="Components" />
        </article>
      </main>

      <TemporaryOnThisPage sections={pageSections} />
    </>
  );
}
