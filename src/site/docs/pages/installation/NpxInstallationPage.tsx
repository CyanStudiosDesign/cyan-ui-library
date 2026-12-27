import Link from "next/link";
import { CodeBlock } from "@/components/blocks/code-block";
import { TemporaryOnThisPage } from "@/site/docs/components/TemporaryOnThisPage";
import { DocsNextLink } from "@/site/docs/markdown/components/DocsNextLink";
import { Text } from "@/components/ui/typography";

const pageSections = [
  { id: "setup", title: "Setup" },
  { id: "add", title: "Add" },
  { id: "next", title: "Next" },
];

export default function NpxInstallationPage() {
  return (
    <>
      <main className="no-scrollbar h-full min-w-0 overflow-y-auto px-6 py-12 md:px-8 lg:px-12">
        <article className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <Text variant="overline">Installation</Text>
            <Text variant="h1">Use npx</Text>
            <Text variant="muted">
              Run commands directly without installing Cyan UI globally. Use
              this when you want the latest CLI each time.
            </Text>
          </header>

          <section id="setup" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">Initialize Your Project</Text>
            <CodeBlock
              code="npx cyan-ui-library@latest init"
              language="bash"
              showLineNumbers={false}
            />
            <Text variant="muted">
              Run this from the root of your app. It creates{" "}
              <code className="font-mono text-fg">cyan.config.json</code> and
              prepares the default import alias.
            </Text>
          </section>

          <section id="add" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">Add Components</Text>
            <CodeBlock
              code="npx cyan-ui-library@latest add button"
              language="bash"
              showLineNumbers={false}
            />
            <Text variant="muted">
              Replace <code className="font-mono text-fg">button</code> with
              the component name from the docs page you are using.
            </Text>
          </section>

          <section id="next" className="flex scroll-mt-20 flex-col gap-4">
            <Text variant="h2">Useful Commands</Text>
            <CodeBlock
              code={`npx cyan-ui-library@latest --help
npx cyan-ui-library@latest list ui
npx cyan-ui-library@latest add accordion`}
              language="bash"
              showLineNumbers={false}
            />
            <Text variant="muted">
              Prefer shorter commands?{" "}
              <Link
                href="/docs/installation/cyan"
                className="text-link underline-offset-4 hover:underline"
              >
                Install the cyan command instead.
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
